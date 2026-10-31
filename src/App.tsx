import React, { useState, useRef, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ChatMessage } from './components/ChatMessage';
import { InputBox } from './components/InputBox';
import { TranscriptModal } from './components/TranscriptModal';
import { Carousel } from './components/Carousel';
import { SequenceWorkflow } from './components/SequenceWorkflow';
import { Timeline } from './components/Timeline';
import { DataTablesAndCallouts } from './components/DataTablesAndCallouts';
import { FollowUpChips } from './components/FollowUpChips';
import { Message, ExhibitItem, TimelineItem, SimulationMode, JudicialTemperament, EvaluatorMode, WarRoomRole, WitnessPersona, ObjectionInterjection, StrategySuggestion } from './types';
import { CASE_PRESETS } from './data/presets';
import { Menu, X, Sparkles, Scale, Layers, ListOrdered, Calendar, Table, MessageSquare, ShieldAlert, Gavel, UserCheck, Users } from 'lucide-react';

// Helper to filter or enforce a strict limit of maximum 1 suggestion chip per category sub-section
const TARGET_CATEGORIES = ['Objection', 'Go Deeper', 'Take Action', 'Strategic Pivot'] as const;

export const enforceOnePerCategory = (
  suggestions?: StrategySuggestion[],
  fallbackPool: StrategySuggestion[] = []
): StrategySuggestion[] => {
  const result: StrategySuggestion[] = [];
  const source = suggestions || [];

  for (const cat of TARGET_CATEGORIES) {
    const fromSource = source.filter(s => s.category === cat);
    const categoryItems = [...fromSource];
    if (categoryItems.length === 0 && fallbackPool.length > 0) {
      const fromPool = fallbackPool.filter(
        s => s.category === cat && !categoryItems.some(c => c.label === s.label)
      );
      if (fromPool.length > 0) {
        categoryItems.push(fromPool[0]);
      }
    }
    // Enforce strict limit of maximum 1 suggestion chip per category section
    result.push(...categoryItems.slice(0, 1));
  }

  return result;
};

export const enforceThreePerCategory = enforceOnePerCategory;

export default function App() {
  const defaultPreset = CASE_PRESETS[0];

  const [selectedPresetId, setSelectedPresetId] = useState<string>(defaultPreset.id);
  const [contextBundle, setContextBundle] = useState<string>(defaultPreset.contextBundle);
  const [currentScore, setCurrentScore] = useState<number>(0);
  const [scoreHistory, setScoreHistory] = useState<number[]>([0]);
  const [latestImpact, setLatestImpact] = useState<number | undefined>(undefined);
  const [latestReasoning, setLatestReasoning] = useState<string | undefined>(undefined);

  const [themeMode, setThemeMode] = useState<'dark' | 'light'>('dark');
  const [activeTab, setActiveTab] = useState<'simulation' | 'carousel' | 'sequence' | 'timeline' | 'analysis'>('simulation');

  // Simulation Controls & Modes
  const [simulationMode, setSimulationMode] = useState<SimulationMode>('cross_exam');
  const [judicialTemperament, setJudicialTemperament] = useState<JudicialTemperament>('textualist');
  const [evaluatorMode, setEvaluatorMode] = useState<EvaluatorMode>('strict_bench');
  const [warRoomRole, setWarRoomRole] = useState<WarRoomRole>('lead_counsel');

  const currentPreset = CASE_PRESETS.find(p => p.id === selectedPresetId) || defaultPreset;

  // Active Witness
  const [activeWitness, setActiveWitness] = useState<WitnessPersona | undefined>(
    currentPreset.witnesses && currentPreset.witnesses.length > 0 ? currentPreset.witnesses[0] : undefined
  );
  const [witnessCredibility, setWitnessCredibility] = useState<number>(activeWitness?.credibilityScore || 85);

  // Dynamic Timeline Array (support additions from RAG extraction)
  const [timelineItems, setTimelineItems] = useState<TimelineItem[]>(currentPreset.timeline);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init-1',
      sender: 'oc',
      text: currentPreset.initialQuestion,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      alertTag: currentPreset.initialAlert,
      callout: currentPreset.highlightCallouts[0],
      suggestedFollowUps: enforceOnePerCategory(currentPreset.quickStrategySuggestions),
    }
  ]);

  const [isThinking, setIsThinking] = useState<boolean>(false);
  const [hearingMode, setHearingMode] = useState<'opposing_counsel' | 'strict_bench' | 'arbitrator'>('opposing_counsel');
  const [audioEnabled, setAudioEnabled] = useState<boolean>(false);
  const [isTranscriptOpen, setIsTranscriptOpen] = useState<boolean>(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);

  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (activeTab === 'simulation') {
      chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isThinking, activeTab]);

  // Read aloud helper
  const handleSpeak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.pitch = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Switch preset
  const handleSelectPreset = (presetId: string) => {
    const preset = CASE_PRESETS.find(p => p.id === presetId) || defaultPreset;
    setSelectedPresetId(preset.id);
    setContextBundle(preset.contextBundle);
    setCurrentScore(0);
    setScoreHistory([0]);
    setLatestImpact(undefined);
    setLatestReasoning(undefined);
    setTimelineItems(preset.timeline);

    const firstWitness = preset.witnesses && preset.witnesses.length > 0 ? preset.witnesses[0] : undefined;
    setActiveWitness(firstWitness);
    setWitnessCredibility(firstWitness?.credibilityScore || 85);

    setMessages([
      {
        id: `init-${Date.now()}`,
        sender: 'oc',
        text: preset.initialQuestion,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        alertTag: preset.initialAlert,
        callout: preset.highlightCallouts[0],
        suggestedFollowUps: enforceOnePerCategory(preset.quickStrategySuggestions),
      }
    ]);
  };

  // Reset session
  const handleReset = () => {
    handleSelectPreset(selectedPresetId);
  };

  // Reset context to default preset text
  const handleResetContext = () => {
    const preset = CASE_PRESETS.find(p => p.id === selectedPresetId) || defaultPreset;
    setContextBundle(preset.contextBundle);
  };

  // Extract Fact to Timeline
  const handleExtractFactToTimeline = (factTitle: string, factDesc: string, sourceDoc: string) => {
    const newItem: TimelineItem = {
      id: `extracted-${Date.now()}`,
      dateTag: new Date().toLocaleDateString(),
      title: factTitle,
      description: `${factDesc} [Extracted from Exhibit ${sourceDoc}]`,
      status: 'critical',
      badgeTag: 'RAG Extracted',
      sourceDoc,
    };
    setTimelineItems(prev => [newItem, ...prev]);
  };

  // Handle user argument submission
  const handleSendMessage = async (text: string) => {
    const userMsgTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: userMsgTime,
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setIsThinking(true);

    try {
      // BRANCH 1: ORAL ARGUMENT
      // Interacts EXCLUSIVELY with the Judge persona before the Bench
      if (simulationMode === 'oral_argument') {
        const payload = {
          contextBundle,
          messages: updatedMessages.map(m => ({ role: m.sender, content: m.text })),
          currentScore,
          hearingMode: 'strict_bench',
          simulationMode: 'oral_argument',
          targetPersona: 'judge',
          judicialTemperament,
          evaluatorMode,
          activeWitness: null, // No witness testifying during oral argument
        };

        const response = await fetch('/api/simulate-cross-exam', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await response.json();

        const impact = data.judgeMessage?.scoreImpact ?? data.scoreAdjustment ?? 0;
        const newScore = data.newScore ?? Math.min(100, Math.max(0, currentScore + impact));
        const judgeText = data.judgeMessage?.text || data.reply || "Counsel, address the Court directly on the statutory text.";
        const judgeAlert = data.judgeMessage?.alertTag || data.alertTag || `⚖️ BENCH INTERROGATORY: ${judicialTemperament.toUpperCase()}`;
        const rulingType = data.judgeMessage?.rulingType || (text.toLowerCase().includes('objection') ? 'Sustained' : 'Bench Interrogatory');

        const judgeMsg: Message = {
          id: `judge-${Date.now()}`,
          sender: 'judge',
          text: judgeText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          alertTag: judgeAlert,
          rulingType: rulingType as any,
          scoreImpact: impact,
          reasoning: data.judgeMessage?.reasoning || data.reasoning || `The Court interrogated Counsel under a ${judicialTemperament} judicial approach.`,
          suggestedFollowUps: enforceOnePerCategory(data.suggestedFollowUps, currentPreset.quickStrategySuggestions),
        };

        setMessages(prev => [...prev, judgeMsg]);
        setCurrentScore(newScore);
        setScoreHistory(prev => [...prev, newScore]);
        setLatestImpact(impact);
        setLatestReasoning(judgeMsg.reasoning);

        if (audioEnabled) {
          handleSpeak(judgeText);
        }
      }

      // BRANCH 2: WITNESS DEPOSITION
      // Interacts with the active witness under sworn examination
      else if (simulationMode === 'witness_deposition') {
        const payload = {
          contextBundle,
          messages: updatedMessages.map(m => ({ role: m.sender, content: m.text })),
          currentScore,
          hearingMode: 'opposing_counsel',
          simulationMode: 'witness_deposition',
          targetPersona: 'witness',
          activeWitness: activeWitness ? {
            id: activeWitness.id,
            name: activeWitness.name,
            role: activeWitness.role,
            roleTitle: activeWitness.roleTitle || activeWitness.role,
            behaviorType: activeWitness.behaviorType,
            backstory: activeWitness.backstory || activeWitness.bias,
            credibilityScore: witnessCredibility,
            swornAffidavitExcerpt: activeWitness.swornAffidavitExcerpt,
          } : null,
          witnessCredibility,
          judicialTemperament,
          evaluatorMode,
        };

        const response = await fetch('/api/simulate-cross-exam', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await response.json();

        const lowerText = text.toLowerCase();
        const hasDirectPressure = lowerText.includes('date') || lowerText.includes('contract') || lowerText.includes('exhibit') || lowerText.includes('401a') || lowerText.includes('inspection') || lowerText.includes('batch') || lowerText.includes('sworn');
        const credReduction = hasDirectPressure ? (data.scoreAdjustment && data.scoreAdjustment > 0 ? 8 : 6) : (lowerText.includes('why') ? 2 : 0);
        const newWitCred = Math.max(15, Math.min(100, witnessCredibility - credReduction));
        setWitnessCredibility(newWitCred);

        const impact = data.scoreAdjustment ?? (hasDirectPressure ? 6 : -2);
        const newScore = data.newScore ?? Math.min(100, Math.max(0, currentScore + impact));
        const witnessText = data.reply || `Under oath, I maintain that our internal telemetry logs were reviewed prior to sign-off.`;

        const witnessMsg: Message = {
          id: `witness-${Date.now()}`,
          sender: 'witness',
          witnessName: activeWitness?.name || 'Sworn Witness',
          witnessRole: activeWitness?.roleTitle || activeWitness?.role || 'Deponent',
          text: witnessText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          witnessCredibilityScore: newWitCred,
          alertTag: data.alertTag || (hasDirectPressure ? "⚠️ Witness Pinned on Record Contradiction" : null),
          impeachmentAlert: (newWitCred < 55 || lowerText.includes('affidavit') || lowerText.includes('contradict')) ? {
            achieved: true,
            contradictoryAffidavitText: activeWitness?.swornAffidavitExcerpt || "Prior Deposition Excerpt: 'I never inspected physical batch #B-88 prior to shipment.'",
            pointsDeducted: 15,
          } : undefined,
          objectionInterjection: (data.alertTag?.toLowerCase().includes('foundation') || Math.random() < 0.25) ? {
            id: `obj-${Date.now()}`,
            type: 'Lacks Foundation',
            objector: 'oc',
            basis: 'FRE Rule 611(a) / Assumes Facts Not in Evidence; witness has answered to best of memory.',
            status: 'pending',
          } : undefined,
          scoreImpact: impact,
          reasoning: data.reasoning || "Witness sworn testimony evaluated against case facts.",
          suggestedFollowUps: enforceOnePerCategory(data.suggestedFollowUps, currentPreset.quickStrategySuggestions),
        };

        setMessages(prev => [...prev, witnessMsg]);
        setCurrentScore(newScore);
        setScoreHistory(prev => [...prev, newScore]);
        setLatestImpact(impact);
        setLatestReasoning(data.reasoning);

        if (audioEnabled) {
          handleSpeak(witnessText);
        }
      }

      // BRANCH 3: CROSS-EXAMINATION
      // Balances Opposing Counsel AND Witness interactions at trial
      else {
        const payload = {
          contextBundle,
          messages: updatedMessages.map(m => ({ role: m.sender, content: m.text })),
          currentScore,
          hearingMode: 'opposing_counsel',
          simulationMode: 'cross_exam',
          targetPersona: 'balanced_counsel_witness',
          activeWitness: activeWitness ? {
            id: activeWitness.id,
            name: activeWitness.name,
            role: activeWitness.role,
            roleTitle: activeWitness.roleTitle || activeWitness.role,
            behaviorType: activeWitness.behaviorType,
            credibilityScore: witnessCredibility,
          } : null,
          witnessCredibility,
          judicialTemperament,
          evaluatorMode,
        };

        const response = await fetch('/api/simulate-cross-exam', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await response.json();

        const impact = data.scoreAdjustment ?? 0;
        const newScore = data.newScore ?? currentScore;
        const balancedMessages: Message[] = [];
        const now = new Date();

        // 1. Witness response on the stand
        const witnessAnswer = data.witnessReply || (data.reply && !data.reply.startsWith("Counsel,") ? data.reply : "I verified the delivery crates arrived, but did not personally execute the laboratory tests.");
        const newWitCred = Math.max(20, witnessCredibility - (impact > 0 ? 5 : 0));
        setWitnessCredibility(newWitCred);

        const witnessMsg: Message = {
          id: `witness-${Date.now()}`,
          sender: 'witness',
          witnessName: activeWitness?.name || 'Sworn Witness',
          witnessRole: activeWitness?.roleTitle || activeWitness?.role || 'Testifying Witness',
          text: witnessAnswer,
          timestamp: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          witnessCredibilityScore: newWitCred,
          scoreImpact: Math.round(impact / 2),
          reasoning: "Sworn testimony given on the witness stand under cross-examination.",
        };
        balancedMessages.push(witnessMsg);

        // 2. Opposing Counsel objection / trial rebuttal balancing the witness
        const ocAnswer = data.ocRebuttal || (data.reply && data.reply.startsWith("Counsel,") ? data.reply : "Your Honor, I object! Counsel is badgering the witness and mischaracterizing the documentary exhibit under FRE 611(a).");
        const nextFollowUps = enforceOnePerCategory(data.suggestedFollowUps, currentPreset.quickStrategySuggestions);

        const ocMsg: Message = {
          id: `oc-${Date.now() + 1}`,
          sender: 'oc',
          text: ocAnswer,
          timestamp: new Date(now.getTime() + 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          alertTag: data.alertTag || "⚖️ Evidentiary Friction: Opposing Counsel Objection",
          scoreImpact: Math.round(impact / 2),
          reasoning: data.reasoning || "Opposing Counsel interjected to preserve trial record.",
          suggestedFollowUps: nextFollowUps,
        };
        balancedMessages.push(ocMsg);

        // 3. Bench Ruling if Judge intervened
        if (data.judgeMessage) {
          const judgeMsg: Message = {
            id: `judge-${Date.now() + 2}`,
            sender: 'judge',
            text: data.judgeMessage.text,
            timestamp: new Date(now.getTime() + 2000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            alertTag: data.judgeMessage.alertTag || "⚖️ BENCH RULING",
            rulingType: data.judgeMessage.rulingType || 'Sustained',
            scoreImpact: data.judgeMessage.scoreImpact,
            reasoning: data.judgeMessage.reasoning,
          };
          balancedMessages.push(judgeMsg);
        }

        setMessages(prev => [...prev, ...balancedMessages]);
        setCurrentScore(newScore);
        setScoreHistory(prev => [...prev, newScore]);
        setLatestImpact(impact);
        setLatestReasoning(data.reasoning);

        if (audioEnabled) {
          handleSpeak(`${witnessAnswer}. ${ocAnswer}`);
        }
      }
    } catch (err) {
      console.error("Simulation request error:", err);
      // Mode-specific fallback handling on network error
      if (simulationMode === 'oral_argument') {
        const fallbackJudgeMsg: Message = {
          id: `judge-err-${Date.now()}`,
          sender: 'judge',
          text: "Counsel, the Court will not entertain ungrounded assertions. Direct the Bench to the specific statutory or contractual authority excusing non-performance.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          alertTag: "⚖️ BENCH INTERROGATORY: Authority Required",
          rulingType: 'Bench Interrogatory',
          scoreImpact: -4,
          suggestedFollowUps: enforceOnePerCategory([], currentPreset.quickStrategySuggestions),
        };
        setMessages(prev => [...prev, fallbackJudgeMsg]);
        setCurrentScore(prev => Math.max(0, prev - 4));
      } else if (simulationMode === 'witness_deposition') {
        const fallbackWitMsg: Message = {
          id: `wit-err-${Date.now()}`,
          sender: 'witness',
          witnessName: activeWitness?.name || 'Sworn Witness',
          text: "Counsel, I am testifying to the best of my recollection, but without the physical logs in front of me I cannot speculate.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          alertTag: "⚠️ Witness Deflection: Speculation Guard",
          scoreImpact: -2,
          suggestedFollowUps: enforceOnePerCategory(currentPreset.quickStrategySuggestions),
        };
        setMessages(prev => [...prev, fallbackWitMsg]);
        setCurrentScore(prev => Math.max(0, prev - 2));
      } else {
        const nextFollowUps = enforceOnePerCategory(currentPreset.quickStrategySuggestions);
        const fallbackOcMsg: Message = {
          id: `oc-err-${Date.now()}`,
          sender: 'oc',
          text: "Counsel, I object to that question under FRE 611(a). You are mischaracterizing the admitted timeline.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          alertTag: "⚠️ Evidentiary Objection: Mischaracterization",
          scoreImpact: -3,
          suggestedFollowUps: nextFollowUps,
        };
        setMessages(prev => [...prev, fallbackOcMsg]);
        setCurrentScore(prev => Math.max(0, prev - 3));
      }
    } finally {
      setIsThinking(false);
    }
  };

  // Cite Exhibit in argument & jump to simulation
  const handleCiteExhibit = (exhibit: ExhibitItem) => {
    const citationText = `[Citing ${exhibit.exhibitNumber}: ${exhibit.title}]\nYour Honor, under ${exhibit.badgeTag}, ${exhibit.caption}`;
    handleSendMessage(citationText);
    setActiveTab('simulation');
  };

  // Cite Timeline Event in argument & jump to simulation
  const handleCiteTimelineEvent = (eventItem: TimelineItem) => {
    const eventText = `[Citing Fact Record ${eventItem.dateTag}]\nCounsel mischaracterizes the record. On ${eventItem.dateTag}, ${eventItem.title} occurred (${eventItem.description}).`;
    handleSendMessage(eventText);
    setActiveTab('simulation');
  };

  // Execute Workflow Shortcut & jump to simulation
  const handleExecuteWorkflowShortcut = (shortcutText: string) => {
    handleSendMessage(shortcutText);
    setActiveTab('simulation');
  };

  // Direct Objection Interjection Trigger
  const handleTriggerObjection = (interjection: ObjectionInterjection) => {
    const userMsgTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: Message = {
      id: `user-objection-${Date.now()}`,
      sender: 'user',
      text: `[OBJECTION]: Your Honor, ${interjection.type}. Under ${interjection.basis}, this question assumes facts not in evidence.`,
      timestamp: userMsgTime,
    };

    const judgeMsgTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const judgeMsg: Message = {
      id: `judge-objection-${Date.now()}`,
      sender: 'judge',
      text: `SUSTAINED. Opposing Counsel, rephrase your question and stick to admitted exhibits.`,
      timestamp: judgeMsgTime,
      rulingType: 'Sustained',
      scoreImpact: 12,
      reasoning: "Timely objection under FRE 611(a) properly preserved record and halted improper questioning.",
    };

    setMessages(prev => [...prev, userMsg, judgeMsg]);
    setCurrentScore(prev => Math.min(100, prev + 12));
    setScoreHistory(prev => [...prev, Math.min(100, currentScore + 12)]);
  };

  // Direct Impeachment Trigger
  const handleTriggerImpeachment = (questionText: string) => {
    handleSendMessage(questionText);
  };

  const isDark = themeMode === 'dark';

  return (
    <div className={`flex h-screen w-screen overflow-hidden font-sans antialiased transition-colors ${
      isDark ? 'bg-[#0A0A0C] text-stone-100' : 'bg-[#F9F9F7] text-[#111111]'
    }`}>
      {/* Mobile Drawer Backdrop */}
      {mobileSidebarOpen && (
        <div
          onClick={() => setMobileSidebarOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 md:hidden"
        />
      )}

      {/* LEFT SIDEBAR (Width: 320px) */}
      <div className={`fixed md:relative z-50 h-full transition-transform duration-200 ease-in-out ${
        mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}>
        <Sidebar
          contextBundle={contextBundle}
          onContextChange={setContextBundle}
          selectedPresetId={selectedPresetId}
          onSelectPreset={handleSelectPreset}
          currentScore={currentScore}
          scoreHistory={scoreHistory}
          latestImpact={latestImpact}
          latestReasoning={latestReasoning}
          onResetContext={handleResetContext}
          isDark={isDark}
          evaluatorMode={evaluatorMode}
        />
      </div>

      {/* MAIN CONTENT PANEL */}
      <main className={`flex-1 flex flex-col h-full min-w-0 relative transition-colors ${
        isDark ? 'bg-[#0E0E10]' : 'bg-[#F9F9F7]'
      }`}>
        {/* Top Header */}
        <div className="flex items-center">
          {/* Mobile Sidebar Toggle */}
          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className={`md:hidden ml-3 p-2 rounded-lg border cursor-pointer ${
              isDark ? 'bg-stone-900 border-stone-800 text-stone-200' : 'bg-white border-[#E5E5E0] text-stone-700'
            }`}
            title="Toggle Sidebar"
          >
            {mobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="flex-1 min-w-0">
            <Header
              title={currentPreset.title}
              activeTab={activeTab}
              onTabChange={setActiveTab}
              onReset={handleReset}
              onOpenTranscript={() => setIsTranscriptOpen(true)}
              hearingMode={hearingMode}
              onModeChange={setHearingMode}
              simulationMode={simulationMode}
              onSimulationModeChange={setSimulationMode}
              judicialTemperament={judicialTemperament}
              onTemperamentChange={setJudicialTemperament}
              evaluatorMode={evaluatorMode}
              onEvaluatorModeChange={setEvaluatorMode}
              warRoomRole={warRoomRole}
              onWarRoomRoleChange={setWarRoomRole}
              audioEnabled={audioEnabled}
              onToggleAudio={() => setAudioEnabled(!audioEnabled)}
              themeMode={themeMode}
              onToggleTheme={() => setThemeMode(isDark ? 'light' : 'dark')}
            />
          </div>
        </div>

        {/* Tab Content Panels */}
        <div className="flex-1 overflow-y-auto px-4 md:px-8 py-5">
          {/* TAB 1: COURTROOM SIMULATION CHAT */}
          {activeTab === 'simulation' && (
            <div className="space-y-4 max-w-4xl mx-auto pb-6">
              {/* Dynamic Simulation Mode Header Banner */}
              {simulationMode === 'oral_argument' && (
                <div className={`border rounded-2xl p-4 text-xs shadow-lg transition-all duration-300 ${
                  evaluatorMode === 'jury_simulation'
                    ? 'bg-gradient-to-r from-indigo-950/80 via-stone-900/90 to-purple-950/80 border-indigo-700/50 text-indigo-100'
                    : 'bg-gradient-to-r from-purple-950/80 via-stone-900/90 to-purple-950/80 border-purple-700/50 text-purple-100'
                }`}>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                        evaluatorMode === 'jury_simulation'
                          ? 'bg-indigo-900/80 border-indigo-500/60 text-indigo-200'
                          : 'bg-purple-900/80 border-purple-500/60 text-purple-200'
                      }`}>
                        {evaluatorMode === 'jury_simulation' ? <Users className="w-5 h-5 text-indigo-300" /> : <Gavel className="w-5 h-5 text-purple-300" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-white text-sm">Oral Argument Session • The Honorable Bench</span>
                          <span className="bg-purple-900/80 text-purple-200 border border-purple-700/60 text-[10px] px-2 py-0.5 rounded font-mono font-bold uppercase">
                            Exclusive Persona: Judge
                          </span>
                          <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold uppercase border ${
                            evaluatorMode === 'jury_simulation'
                              ? 'bg-indigo-900/80 text-indigo-200 border-indigo-700/60'
                              : 'bg-amber-950/80 text-amber-300 border-amber-800/60'
                          }`}>
                            {evaluatorMode === 'jury_simulation' ? '👥 Evaluator: Jury Sentiment' : '⚖️ Evaluator: Strict Bench'}
                          </span>
                          <span className="bg-amber-950/80 text-amber-300 border border-amber-800/60 text-[10px] px-2 py-0.5 rounded font-mono font-bold uppercase">
                            Temperament: {judicialTemperament}
                          </span>
                        </div>
                        <p className="text-purple-300 text-[11px] mt-1">
                          Counsel presents legal argument directly to the Bench. The Court questions statutory interpretation, standard of review, and case precedent.
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0 hidden sm:block">
                      <div className="text-[10px] uppercase font-mono text-purple-300 font-bold">
                        {evaluatorMode === 'jury_simulation' ? 'Deliberation Target' : 'Standard of Review'}
                      </div>
                      <div className={`text-sm font-bold font-mono ${evaluatorMode === 'jury_simulation' ? 'text-indigo-300' : 'text-amber-300'}`}>
                        {evaluatorMode === 'jury_simulation' ? 'Jury Sentiment Simulation' : 'Strict Bench Scrutiny'}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {simulationMode === 'witness_deposition' && activeWitness && (
                <div className={`border rounded-2xl p-4 text-xs shadow-lg transition-all duration-300 ${
                  evaluatorMode === 'jury_simulation'
                    ? 'bg-gradient-to-r from-indigo-950/80 via-stone-900/90 to-blue-950/80 border-indigo-700/50 text-blue-100'
                    : 'bg-gradient-to-r from-blue-950/80 via-stone-900/90 to-blue-950/80 border-blue-700/50 text-blue-100'
                }`}>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      {activeWitness.avatarUrl ? (
                        <img
                          src={activeWitness.avatarUrl}
                          alt={activeWitness.name}
                          className="w-10 h-10 rounded-xl border border-blue-400 object-cover shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-xl bg-blue-900/80 border border-blue-500/60 flex items-center justify-center font-bold text-sm text-blue-200 shrink-0">
                          {activeWitness.name.split(' ').map(n => n[0]).join('')}
                        </div>
                      )}
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-white text-sm">Deposition Examination: {activeWitness.name}</span>
                          <span className="bg-blue-900/80 text-blue-200 border border-blue-700/60 text-[10px] px-2 py-0.5 rounded font-mono font-bold uppercase">
                            {activeWitness.roleTitle || activeWitness.role}
                          </span>
                          <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold uppercase border ${
                            evaluatorMode === 'jury_simulation'
                              ? 'bg-indigo-900/80 text-indigo-200 border-indigo-700/60'
                              : 'bg-amber-950/80 text-amber-300 border-amber-800/60'
                          }`}>
                            {evaluatorMode === 'jury_simulation' ? '👥 Evaluator: Jury Sentiment' : '⚖️ Evaluator: Strict Bench'}
                          </span>
                          <span className="bg-stone-800 text-stone-300 border border-stone-700 text-[10px] px-2 py-0.5 rounded font-mono uppercase">
                            Style: {activeWitness.behaviorType?.replace('_', ' ')}
                          </span>
                        </div>
                        <p className="text-blue-300 text-[11px] mt-1">
                          {activeWitness.backstory || activeWitness.bias || 'Witness testifying under oath under examination by Counsel.'}
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-[10px] uppercase font-mono text-blue-300 font-bold">Credibility Index</div>
                      <div className="text-lg font-bold font-mono text-emerald-400">{witnessCredibility}%</div>
                    </div>
                  </div>

                  {/* Witness switcher if case has multiple witnesses */}
                  {currentPreset.witnesses && currentPreset.witnesses.length > 1 && (
                    <div className="mt-3 pt-2.5 border-t border-blue-800/40 flex items-center gap-2">
                      <span className="text-[10px] font-mono text-blue-300 font-bold uppercase">Switch Deponent:</span>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {currentPreset.witnesses.map((w) => (
                          <button
                            key={w.id}
                            onClick={() => {
                              setActiveWitness(w);
                              setWitnessCredibility(w.credibilityScore);
                            }}
                            className={`px-2.5 py-0.5 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                              activeWitness?.id === w.id
                                ? 'bg-blue-600 text-white font-bold'
                                : 'bg-blue-900/60 text-blue-300 hover:bg-blue-800/80'
                            }`}
                          >
                            {w.name} ({w.roleTitle || w.role})
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {simulationMode === 'cross_exam' && (
                <div className={`border rounded-2xl p-4 text-xs shadow-lg transition-all duration-300 ${
                  evaluatorMode === 'jury_simulation'
                    ? 'bg-gradient-to-r from-indigo-950/85 via-stone-900/90 to-purple-950/85 border-indigo-700/60 text-indigo-100'
                    : 'bg-gradient-to-r from-emerald-950/80 via-stone-900/90 to-amber-950/80 border-emerald-700/50 text-emerald-100'
                }`}>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                        evaluatorMode === 'jury_simulation'
                          ? 'bg-indigo-900/80 border-indigo-500/60 text-indigo-200'
                          : 'bg-emerald-900/80 border-emerald-500/60 text-emerald-200'
                      }`}>
                        {evaluatorMode === 'jury_simulation' ? <Users className="w-5 h-5 text-indigo-300" /> : <Scale className="w-5 h-5 text-emerald-300" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-white text-sm">
                            {evaluatorMode === 'jury_simulation'
                              ? 'Jury Trial Cross-Examination • Civic Deliberation Mode'
                              : 'Trial Cross-Examination • Balanced Adversarial Mode'}
                          </span>
                          <span className="bg-emerald-900/80 text-emerald-200 border border-emerald-700/60 text-[10px] px-2 py-0.5 rounded font-mono font-bold uppercase">
                            Dual Personas: Witness + Opposing Counsel
                          </span>
                          <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold uppercase border ${
                            evaluatorMode === 'jury_simulation'
                              ? 'bg-indigo-900/80 text-indigo-200 border-indigo-700/60'
                              : 'bg-amber-950/80 text-amber-300 border-amber-800/60'
                          }`}>
                            {evaluatorMode === 'jury_simulation' ? '👥 Evaluator: Jury Sentiment' : '⚖️ Evaluator: Strict Bench'}
                          </span>
                        </div>
                        <p className={`text-[11px] mt-1 ${evaluatorMode === 'jury_simulation' ? 'text-indigo-200/80' : 'text-stone-300'}`}>
                          Balancing cross-examination of <span className="font-semibold text-white">{activeWitness?.name || 'the witness on the stand'}</span> with active evidentiary defense and objections from <span className="font-semibold text-amber-300">Opposing Counsel</span>, evaluated under <span className="font-semibold underline">{evaluatorMode === 'jury_simulation' ? '12-peer jury sentiment scrutiny' : 'strict bench judicial standards'}</span>.
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0 hidden sm:block">
                      <div className={`text-[10px] uppercase font-mono font-bold ${evaluatorMode === 'jury_simulation' ? 'text-indigo-300' : 'text-emerald-300'}`}>
                        {evaluatorMode === 'jury_simulation' ? 'Jury Sentiment Index' : 'Witness Credibility'}
                      </div>
                      <div className={`text-sm font-bold font-mono ${evaluatorMode === 'jury_simulation' ? 'text-indigo-300' : 'text-emerald-400'}`}>
                        {evaluatorMode === 'jury_simulation' ? `${currentScore}%` : `${witnessCredibility}%`}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {messages.map((msg) => (
                <ChatMessage
                  key={msg.id}
                  message={msg}
                  onSpeak={handleSpeak}
                  onSelectSuggestion={(prompt) => handleSendMessage(prompt)}
                  onTriggerObjection={handleTriggerObjection}
                  onTriggerImpeachment={handleTriggerImpeachment}
                  isDark={isDark}
                />
              ))}

              {/* Thinking Loading Indicator */}
              {isThinking && (
                <div className="flex gap-3.5 my-4 items-start">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 shadow-2xs font-sans ${
                    simulationMode === 'oral_argument'
                      ? 'bg-purple-900 text-purple-200 border border-purple-600'
                      : simulationMode === 'witness_deposition'
                      ? 'bg-blue-900 text-blue-200 border border-blue-600'
                      : 'bg-emerald-900 text-emerald-200 border border-emerald-600'
                  }`}>
                    {simulationMode === 'oral_argument' ? 'BENCH' : simulationMode === 'witness_deposition' ? 'WIT' : 'TRIAL'}
                  </div>
                  <div className={`border rounded-2xl p-4 shadow-2xs text-xs font-mono flex items-center gap-2 ${
                    isDark ? 'bg-stone-900 border-stone-800 text-stone-300' : 'bg-white border-[#E5E5E0] text-stone-600'
                  }`}>
                    <span className={`w-2 h-2 rounded-full animate-ping ${
                      simulationMode === 'oral_argument'
                        ? 'bg-purple-500'
                        : simulationMode === 'witness_deposition'
                        ? 'bg-blue-500'
                        : 'bg-emerald-500'
                    }`}></span>
                    <span>
                      {simulationMode === 'oral_argument'
                        ? `The Court (${judicialTemperament} bench) is evaluating legal arguments & preparing bench interrogatories...`
                        : simulationMode === 'witness_deposition'
                        ? `Deponent ${activeWitness?.name || 'Witness'} is answering under oath...`
                        : `Witness is testifying on the stand while Opposing Counsel reviews the record for objections...`}
                    </span>
                  </div>
                </div>
              )}

              <div ref={chatBottomRef} />
            </div>
          )}

          {/* TAB 2: EVIDENCE & EXHIBIT CAROUSEL */}
          {activeTab === 'carousel' && (
            <div className="max-w-5xl mx-auto py-2 space-y-4">
              <Carousel
                exhibits={currentPreset.exhibits}
                onCiteExhibit={handleCiteExhibit}
                onExtractFactToTimeline={handleExtractFactToTimeline}
              />
            </div>
          )}

          {/* TAB 3: STEP-BY-STEP GUIDED WORKFLOW (<Sequence>) */}
          {activeTab === 'sequence' && (
            <div className="max-w-4xl mx-auto py-2 space-y-4">
              <SequenceWorkflow
                steps={currentPreset.workflowSteps}
                onExecuteShortcut={handleExecuteWorkflowShortcut}
              />
            </div>
          )}

          {/* TAB 4: CHRONOLOGICAL FACT TIMELINE (<Timeline>) */}
          {activeTab === 'timeline' && (
            <div className="max-w-4xl mx-auto py-2 space-y-4">
              <Timeline
                items={timelineItems}
                onCiteEvent={handleCiteTimelineEvent}
              />
            </div>
          )}

          {/* TAB 5: DATA TABLES & HIGHLIGHT CALLOUTS */}
          {activeTab === 'analysis' && (
            <div className="max-w-5xl mx-auto py-2 space-y-6">
              <DataTablesAndCallouts
                tableConfig={currentPreset.tableConfig}
                highlightCallouts={currentPreset.highlightCallouts}
              />
            </div>
          )}
        </div>

        {/* Bottom Input Area (Available on Chat tab) */}
        {activeTab === 'simulation' && (
          <InputBox
            onSendMessage={handleSendMessage}
            disabled={isThinking}
            suggestions={enforceOnePerCategory(currentPreset.quickStrategySuggestions)}
            isDark={isDark}
            simulationMode={simulationMode}
            activeWitnessName={activeWitness?.name}
          />
        )}
      </main>

      {/* Transcript & Analytics Export Modal */}
      <TranscriptModal
        isOpen={isTranscriptOpen}
        onClose={() => setIsTranscriptOpen(false)}
        messages={messages}
        contextBundle={contextBundle}
        currentScore={currentScore}
      />
    </div>
  );
}

