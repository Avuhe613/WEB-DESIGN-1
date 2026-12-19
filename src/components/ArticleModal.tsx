import {useEffect} from 'react';
import {X} from 'lucide-react';
import type {EyeHealthArticle} from '../data/clinicContent';

interface ArticleModalProps {
  article: EyeHealthArticle | null;
  onClose: () => void;
  onBookConsultation: () => void;
}

export function ArticleModal({article, onClose, onBookConsultation}: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2538]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#EEF3F7] pb-5">
          <div>
            <p className="text-xs font-medium text-[#0E6B8A]">
              {article.category}
              <span aria-hidden="true" className="mx-2 text-[#B6C5D1]">
                ·
              </span>
              <span className="text-[#4A5F70]">{article.readTime}</span>
              {article.isSample && (
                <>
                  <span aria-hidden="true" className="mx-2 text-[#B6C5D1]">
                    ·
                  </span>
                  <span className="text-[#9C7128]">Sample educational article</span>
                </>
              )}
            </p>
            <h2
              id="article-modal-title"
              className="mt-2 font-display text-2xl font-medium leading-snug text-[#0B2538] sm:text-3xl"
            >
              {article.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#DAE4EC] text-[#4A5F70] transition-colors hover:bg-[#F6F9FB] hover:text-[#0B2538]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-4 text-base leading-relaxed text-[#354A5A]">
          {article.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-8 rounded-lg bg-[#F6F9FB] p-5">
          <h3 className="font-sans text-sm font-semibold text-[#0B2538]">Key Takeaways</h3>
          <ul className="mt-3 space-y-2 text-sm text-[#4A5F70]">
            {article.keyTakeaways.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B88A3B]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-5 text-xs leading-relaxed text-[#647888]">
          This sample article provides general eye-health information only and does not diagnose or
          replace an individual eye examination. Replace or review articles with your clinical team
          before publishing.
        </p>

        <div className="mt-6 flex flex-col gap-3 border-t border-[#EEF3F7] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] cursor-pointer rounded-lg border border-[#DAE4EC] px-5 py-2.5 text-sm font-medium text-[#0B2538] transition-colors hover:bg-[#F6F9FB]"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookConsultation();
            }}
            className="min-h-[44px] cursor-pointer rounded-lg bg-[#0E6B8A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0A5670]"
          >
            Book a Consultation
          </button>
        </div>
      </div>
    </div>
  );
}
