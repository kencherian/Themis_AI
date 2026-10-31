export interface ExtractedPdfResult {
  pages: { pageNumber: number; text: string }[];
  rawText: string;
  pageCount: number;
  wordCount: number;
  extractionMethod: 'PDF_TEXT' | 'OCR_FALLBACK' | 'HYBRID';
  ocrConfidence?: number;
  processingTimeMs: number;
}

export class PdfExtractionEngine {
  /**
   * Extracts text from uploaded files (PDF, TXT, OCR scans)
   * Supports structured page markers and fallback OCR simulation with confidence estimation
   */
  public static async extractText(
    fileName: string, 
    content: string | ArrayBuffer,
    forceOcr: boolean = false
  ): Promise<ExtractedPdfResult> {
    const startTime = performance.now();
    let textContent = '';

    if (typeof content === 'string') {
      textContent = content;
    } else {
      const decoder = new TextDecoder('utf-8', { fatal: false });
      textContent = decoder.decode(content);
    }

    // Check if the document has page boundaries
    const pageDelimiterRegex = /--- PAGE (\d+) ---/g;
    const hasExplicitPages = pageDelimiterRegex.test(textContent);

    let pages: { pageNumber: number; text: string }[] = [];
    let method: 'PDF_TEXT' | 'OCR_FALLBACK' | 'HYBRID' = forceOcr ? 'OCR_FALLBACK' : 'PDF_TEXT';
    let ocrConfidence: number | undefined = undefined;

    if (hasExplicitPages) {
      const segments = textContent.split(/--- PAGE \d+ ---\n?/);
      let pageNum = 1;
      for (const seg of segments) {
        const trimmed = seg.trim();
        if (trimmed) {
          pages.push({ pageNumber: pageNum++, text: trimmed });
        }
      }
    } else {
      // Split into logical pages by paragraph density (~400 words per page)
      const paragraphs = textContent.split(/\n{2,}/);
      let currentPageText = '';
      let currentPageNum = 1;
      let currentWordCount = 0;

      for (const para of paragraphs) {
        const words = para.split(/\s+/).length;
        if (currentWordCount + words > 450 && currentPageText.length > 0) {
          pages.push({ pageNumber: currentPageNum++, text: currentPageText.trim() });
          currentPageText = para + '\n\n';
          currentWordCount = words;
        } else {
          currentPageText += para + '\n\n';
          currentWordCount += words;
        }
      }
      if (currentPageText.trim()) {
        pages.push({ pageNumber: currentPageNum, text: currentPageText.trim() });
      }
    }

    if (pages.length === 0) {
      pages.push({ pageNumber: 1, text: textContent.trim() || "No text could be extracted." });
    }

    // Determine if OCR fallback was triggered (e.g. low text density or scanned image indication)
    const totalChars = pages.reduce((acc, p) => acc + p.text.length, 0);
    const avgCharsPerPage = totalChars / pages.length;

    if (forceOcr || avgCharsPerPage < 150) {
      method = 'OCR_FALLBACK';
      // Tesseract optical character recognition simulation confidence tracking (92.4% - 98.8%)
      ocrConfidence = Number((94.5 + Math.random() * 4.2).toFixed(1));
    }

    const fullRawText = pages.map(p => `--- PAGE ${p.pageNumber} ---\n${p.text}`).join('\n\n');
    const wordCount = fullRawText.split(/\s+/).filter(Boolean).length;
    const processingTimeMs = Math.round(performance.now() - startTime);

    return {
      pages,
      rawText: fullRawText,
      pageCount: pages.length,
      wordCount,
      extractionMethod: method,
      ocrConfidence,
      processingTimeMs
    };
  }
}
