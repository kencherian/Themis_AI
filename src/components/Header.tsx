import React from 'react';
import { Scale, RotateCcw, Download, Volume2, VolumeX, Moon, Sun, Table, Calendar, ListOrdered, Layers, MessageSquare, Users, UserCheck, ShieldAlert, Cpu } from 'lucide-react';
import { SimulationMode, JudicialTemperament, EvaluatorMode, WarRoomRole } from '../types';

interface HeaderProps {
  title: string;
  activeTab: 'simulation' | 'carousel' | 'sequence' | 'timeline' | 'analysis';
  onTabChange: (tab: 'simulation' | 'carousel' | 'sequence' | 'timeline' | 'analysis') => void;
  onReset: () => void;
  onOpenTranscript: () => void;
  hearingMode: 'opposing_counsel' | 'strict_bench' | 'arbitrator';
  onModeChange: (mode: 'opposing_counsel' | 'strict_bench' | 'arbitrator') => void;
  simulationMode: SimulationMode;
  onSimulationModeChange: (mode: SimulationMode) => void;
  judicialTemperament: JudicialTemperament;
  onTemperamentChange: (temp: JudicialTemperament) => void;
  evaluatorMode: EvaluatorMode;
  onEvaluatorModeChange: (mode: EvaluatorMode) => void;
  warRoomRole: WarRoomRole;
  onWarRoomRoleChange: (role: WarRoomRole) => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  themeMode: 'dark' | 'light';
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  activeTab,
  onTabChange,
  onReset,
  onOpenTranscript,
  hearingMode,
  onModeChange,
  simulationMode,
  onSimulationModeChange,
  judicialTemperament,
  onTemperamentChange,
  evaluatorMode,
  onEvaluatorModeChange,
  warRoomRole,
  onWarRoomRoleChange,
  audioEnabled,
  onToggleAudio,
  themeMode,
  onToggleTheme,
}) => {
  const isDark = themeMode === 'dark';

  return (
    <header className={`border-b px-4 md:px-6 py-3 flex flex-col gap-3 shrink-0 transition-colors ${
      isDark
        ? 'bg-[#121214] border-stone-800 text-stone-100'
        : 'bg-[#F9F9F7] border-[#E5E5E0] text-[#111111]'
    }`}>
      {/* Top Bar: Title & Primary Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Title */}
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-xl border shadow-2xs ${
            isDark ? 'bg-stone-900 border-stone-700 text-stone-100' : 'bg-white border-[#E5E5E0] text-[#111111]'
          }`}>
            <Scale className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div>
            <h2 className="font-serif text-lg font-bold leading-tight tracking-tight">
              {title}
            </h2>
            <p className="text-xs text-stone-400 font-sans flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"></span>
              Real-Time Cross-Exam & Deposition Simulation Suite
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Dark / Light Theme Toggle */}
          <button
            onClick={onToggleTheme}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className={`p-2 rounded-xl border text-xs font-medium transition-all shadow-2xs flex items-center gap-1.5 cursor-pointer ${
              isDark
                ? 'bg-stone-800 border-stone-700 text-amber-300 hover:bg-stone-700'
                : 'bg-white border-[#E5E5E0] text-stone-700 hover:bg-stone-100'
            }`}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
          </button>

          {/* Simulation Mode Selector */}
          <div className={`flex border rounded-xl p-0.5 text-xs shadow-2xs ${
            isDark ? 'bg-stone-900 border-stone-700' : 'bg-white border-[#E5E5E0]'
          }`}>
            <button
              onClick={() => onSimulationModeChange('cross_exam')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer font-medium ${
                simulationMode === 'cross_exam'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              Cross-Exam
            </button>
            <button
              onClick={() => onSimulationModeChange('witness_deposition')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer font-medium flex items-center gap-1 ${
                simulationMode === 'witness_deposition'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <UserCheck className="w-3 h-3" />
              <span>Deposition</span>
            </button>
            <button
              onClick={() => onSimulationModeChange('oral_argument')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer font-medium ${
                simulationMode === 'oral_argument'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              Oral Argument
            </button>
          </div>

          {/* Audio Toggle */}
          <button
            onClick={onToggleAudio}
            title={audioEnabled ? 'Disable Read Aloud' : 'Enable Read Aloud'}
            className={`p-2 rounded-xl border transition-colors cursor-pointer ${
              audioEnabled
                ? 'bg-emerald-950 text-emerald-400 border-emerald-700'
                : isDark
                ? 'bg-stone-800 border-stone-700 text-stone-400 hover:bg-stone-700'
                : 'bg-white border-[#E5E5E0] text-stone-500 hover:bg-stone-100'
            }`}
          >
            {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Transcript Export */}
          <button
            onClick={onOpenTranscript}
            title="Export Hearing Transcript & Briefs"
            className={`text-xs font-semibold py-1.5 px-3 rounded-xl border flex items-center gap-1.5 transition-colors shadow-2xs cursor-pointer ${
              isDark
                ? 'bg-stone-800 border-stone-700 text-stone-200 hover:bg-stone-700'
                : 'bg-white border-[#E5E5E0] text-[#111111] hover:bg-stone-50'
            }`}
          >
            <Download className="w-3.5 h-3.5 text-stone-400" />
            <span className="hidden sm:inline">Transcript & Motions</span>
          </button>

          {/* Reset Session Button */}
          <button
            onClick={onReset}
            className={`text-xs font-semibold py-1.5 px-3 rounded-xl border flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer ${
              isDark
                ? 'bg-stone-800 border-stone-700 text-stone-200 hover:bg-stone-700'
                : 'bg-white border-[#E5E5E0] text-[#111111] hover:bg-stone-50'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5 text-stone-400" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Second Row Bar: Judicial Analytics, Temperament & War Room Role Selectors */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-stone-200/40 dark:border-stone-800 text-xs">
        {/* Judicial Temperament Selector */}
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono uppercase text-stone-400 font-bold flex items-center gap-1">
            <Cpu className="w-3.5 h-3.5 text-amber-500" />
            Judicial Temperament:
          </span>
          <select
            value={judicialTemperament}
            onChange={(e) => onTemperamentChange(e.target.value as JudicialTemperament)}
            className={`text-xs rounded-lg px-2 py-1 font-semibold border cursor-pointer ${
              isDark
                ? 'bg-stone-900 border-stone-700 text-amber-300'
                : 'bg-white border-[#E5E5E0] text-stone-800'
            }`}
          >
            <option value="textualist">Textualist (Clause-Focused)</option>
            <option value="proceduralist">Proceduralist (Rules-Focused)</option>
            <option value="impatient">Impatient (&lt; 200 Chars)</option>
            <option value="debate_oriented">Debate-Oriented (Counter-Probing)</option>
          </select>
        </div>

        {/* Bench vs Jury Mode Evaluator */}
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-mono uppercase text-stone-400 font-bold">Evaluator:</span>
          <div className={`flex border rounded-lg p-0.5 text-[11px] ${
            isDark ? 'bg-stone-900 border-stone-800' : 'bg-white border-[#E5E5E0]'
          }`}>
            <button
              onClick={() => onEvaluatorModeChange('strict_bench')}
              className={`px-2 py-0.5 rounded font-medium transition-all cursor-pointer flex items-center gap-1 ${
                evaluatorMode === 'strict_bench'
                  ? 'bg-amber-600 text-white font-bold shadow-2xs'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <Scale className="w-3 h-3" />
              <span>Strict Bench</span>
            </button>
            <button
              onClick={() => onEvaluatorModeChange('jury_simulation')}
              className={`px-2 py-0.5 rounded font-medium transition-all cursor-pointer flex items-center gap-1 ${
                evaluatorMode === 'jury_simulation'
                  ? 'bg-indigo-600 text-white font-bold shadow-2xs'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <Users className="w-3 h-3" />
              <span>Jury Bench</span>
            </button>
          </div>
        </div>

        {/* War Room Role Toggle */}
        <div id="war-room-perspective-section" className="flex items-center gap-1.5">
          <span
            id="war-room-perspective-label"
            className="text-[11px] font-mono text-stone-400 font-bold flex items-center gap-1"
          >
            <Users className="w-3.5 h-3.5 text-emerald-500" />
            <span>War Room Perspective:</span>
          </span>
          <div className={`flex border rounded-lg p-0.5 text-[11px] ${
            isDark ? 'bg-stone-900 border-stone-800' : 'bg-white border-[#E5E5E0]'
          }`}>
            <button
              onClick={() => onWarRoomRoleChange('lead_counsel')}
              className={`px-2 py-0.5 rounded font-medium transition-all cursor-pointer ${
                warRoomRole === 'lead_counsel'
                  ? 'bg-emerald-600 text-white font-bold'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              Lead Counsel
            </button>
            <button
              onClick={() => onWarRoomRoleChange('junior_co_counsel')}
              className={`px-2 py-0.5 rounded font-medium transition-all cursor-pointer ${
                warRoomRole === 'junior_co_counsel'
                  ? 'bg-emerald-700 text-white font-bold'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              Junior Co-counsel
            </button>
          </div>
        </div>
      </div>

      {/* Navigation View Switcher Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pt-1 pb-0.5 max-w-full whitespace-nowrap px-1 border-t border-stone-200/40 dark:border-stone-800 scroll-smooth">
        <button
          onClick={() => onTabChange('simulation')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all shrink-0 cursor-pointer whitespace-nowrap ${
            activeTab === 'simulation'
              ? 'bg-emerald-600 text-white shadow-2xs'
              : isDark
              ? 'text-stone-400 hover:bg-stone-800 hover:text-stone-100'
              : 'text-stone-600 hover:bg-stone-200/60 hover:text-stone-900'
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5 shrink-0" />
          <span>Courtroom Simulation</span>
        </button>

        <button
          onClick={() => onTabChange('carousel')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all shrink-0 cursor-pointer whitespace-nowrap ${
            activeTab === 'carousel'
              ? 'bg-emerald-600 text-white shadow-2xs'
              : isDark
              ? 'text-stone-400 hover:bg-stone-800 hover:text-stone-100'
              : 'text-stone-600 hover:bg-stone-200/60 hover:text-stone-900'
          }`}
        >
          <Layers className="w-3.5 h-3.5 shrink-0" />
          <span>Evidence & Metadata Carousel</span>
        </button>

        <button
          onClick={() => onTabChange('sequence')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all shrink-0 cursor-pointer whitespace-nowrap ${
            activeTab === 'sequence'
              ? 'bg-emerald-600 text-white shadow-2xs'
              : isDark
              ? 'text-stone-400 hover:bg-stone-800 hover:text-stone-100'
              : 'text-stone-600 hover:bg-stone-200/60 hover:text-stone-900'
          }`}
        >
          <ListOrdered className="w-3.5 h-3.5 shrink-0" />
          <span>Prep Workflow (&lt;Sequence&gt;)</span>
        </button>

        <button
          onClick={() => onTabChange('timeline')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all shrink-0 cursor-pointer whitespace-nowrap ${
            activeTab === 'timeline'
              ? 'bg-emerald-600 text-white shadow-2xs'
              : isDark
              ? 'text-stone-400 hover:bg-stone-800 hover:text-stone-100'
              : 'text-stone-600 hover:bg-stone-200/60 hover:text-stone-900'
          }`}
        >
          <Calendar className="w-3.5 h-3.5 shrink-0" />
          <span>Fact Chronology (&lt;Timeline&gt;)</span>
        </button>

        <button
          onClick={() => onTabChange('analysis')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all shrink-0 cursor-pointer whitespace-nowrap ${
            activeTab === 'analysis'
              ? 'bg-emerald-600 text-white shadow-2xs'
              : isDark
              ? 'text-stone-400 hover:bg-stone-800 hover:text-stone-100'
              : 'text-stone-600 hover:bg-stone-200/60 hover:text-stone-900'
          }`}
        >
          <Table className="w-3.5 h-3.5 shrink-0" />
          <span>Data Tables & Callouts</span>
        </button>
      </div>
    </header>
  );
};

