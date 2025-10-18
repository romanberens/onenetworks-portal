import React, { useEffect, useMemo, useRef, useState } from "react";
import ReadingProgress from "./ReadingProgress";

const WORDS_PER_MINUTE = 220;

const formatReadingTime = (wordCount) => {
  const minutes = Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE));
  return `${minutes} min czytania`;
};

const getWordCount = (content) => {
  const normalized = content
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .join(" ")
    .trim();

  if (!normalized) {
    return 0;
  }

  return normalized.split(/\s+/).length;
};

const ArticleModal = ({ article, isOpen, onClose }) => {
  const modalRef = useRef(null);
  const contentRef = useRef(null);
  const closeButtonRef = useRef(null);
  const [progress, setProgress] = useState(0);

  const wordCount = useMemo(() => getWordCount(article.content), [article.content]);
  const readingLabel = useMemo(() => formatReadingTime(wordCount), [wordCount]);

  useEffect(() => {
    if (!isOpen) {
      setProgress(0);
      return undefined;
    }

    const contentEl = contentRef.current;

    const updateProgress = () => {
      if (!contentEl) return;
      const { scrollTop, scrollHeight, clientHeight } = contentEl;
      const maxScroll = scrollHeight - clientHeight;
      const nextProgress = maxScroll > 0 ? scrollTop / maxScroll : 1;
      setProgress(nextProgress);
    };

    updateProgress();
    contentEl?.addEventListener("scroll", updateProgress, { passive: true });

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      contentEl?.removeEventListener("scroll", updateProgress);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose]);

  const handleOverlayClick = (event) => {
    if (event.target === modalRef.current) {
      onClose();
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div
      ref={modalRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4 py-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
    >
      <div className="relative flex max-h-full w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 text-slate-100 shadow-2xl">
        <ReadingProgress progress={progress} />
        <div className="flex h-full w-full flex-col">
          <header className="flex items-start justify-between gap-6 border-b border-slate-800 px-8 py-6">
            <div className="flex flex-col gap-2">
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/80">OneNetworks Insights</p>
              <h2 id="article-modal-title" className="text-2xl font-semibold text-white">
                {article.title}
              </h2>
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
                <span>{new Date(article.date).toLocaleDateString("pl-PL", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}</span>
                <span aria-hidden="true">•</span>
                <span>{article.author}</span>
                <span aria-hidden="true">•</span>
                <span>{readingLabel}</span>
              </div>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="rounded-full border border-slate-700 p-2 text-slate-300 transition hover:border-cyan-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              aria-label="Zamknij modal"
            >
              <span aria-hidden="true" className="text-xl">
                ×
              </span>
            </button>
          </header>

          <div className="relative h-[65vh] overflow-hidden">
            <div
              ref={contentRef}
              className="h-full space-y-6 overflow-y-auto px-8 py-6 pr-12 text-base leading-relaxed text-slate-200"
            >
              <div className="mb-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 text-sm text-slate-300 shadow-inner">
                <p>
                  Szacowany czas czytania: <span className="font-medium text-cyan-300">{readingLabel}</span> ({wordCount}{" "}
                  słów)
                </p>
              </div>
              {article.content.map((paragraph, index) => (
                <p key={index} className="text-slate-200">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <footer className="flex items-center justify-between gap-4 border-t border-slate-800 bg-slate-900/80 px-8 py-6">
            <div className="text-sm text-slate-400">
              Dziękujemy za czytanie OneNetworks. Pozostań na bieżąco z przyszłymi analizami i historiami z sieci dostaw.
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-cyan-500 px-5 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/30 transition hover:bg-cyan-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              Zamknij artykuł
            </button>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default ArticleModal;
