import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Comic } from '../data/comics';

/**
 * Sample pages from a comic: the opening four pages in order, then its
 * "Why this matters" page. Files live in public/assets/studio/pages as
 * <slug>-1.jpg … <slug>-5.jpg. A click opens a reader that pages through
 * them (arrow keys, the on-screen arrows, Esc to close).
 */
const OPENING = 4;
const TOTAL = 5;

const pagesOf = (comic: Comic) =>
  Array.from({ length: TOTAL }, (_, i) => ({
    src: `/assets/studio/pages/${comic.slug}-${i + 1}.jpg`,
    alt:
      i < OPENING
        ? `${comic.title}, page ${i + 1}`
        : `${comic.title}, the "Why this matters" page`,
    note: i < OPENING ? `Page ${i + 1}` : 'Why this matters',
  }));

export const SamplePages: React.FC<{ comic: Comic }> = ({ comic }) => {
  const pages = pagesOf(comic);
  const [at, setAt] = useState<number | null>(null);
  const open = at !== null;
  const overlay = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const step = (by: number) =>
    setAt((i) => (i === null ? i : Math.min(Math.max(i + by, 0), TOTAL - 1)));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAt(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
      // Keep Tab inside the reader's own buttons.
      if (e.key === 'Tab' && overlay.current) {
        const stops: HTMLElement[] = Array.prototype.slice.call(
          overlay.current.querySelectorAll('button'),
        );
        const here = stops.indexOf(document.activeElement as HTMLElement);
        const next = (here + (e.shiftKey ? -1 : 1) + stops.length) % stops.length;
        e.preventDefault();
        stops[next]?.focus();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    close.current?.focus();
    const back = opener.current;
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      back?.focus();
    };
  }, [open]);

  // Each page starts at its top.
  useEffect(() => {
    if (overlay.current) overlay.current.scrollTop = 0;
  }, [at]);

  const arrow =
    'fixed top-1/2 -translate-y-1/2 z-10 p-2 bg-noir-900 border border-noir-border text-ink/70 hover:text-ink transition-colors aria-disabled:opacity-25 aria-disabled:hover:text-ink/70 aria-disabled:cursor-default';

  return (
    <div>
      <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-ink/40 mb-6">
        The opening pages
      </h2>
      <p className="text-lg text-ink/70 font-light leading-relaxed mb-8">
        The first four pages, and the page that closes the comic: why its story matters, and the
        research behind it.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 items-start">
        {pages.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={(e) => {
              opener.current = e.currentTarget;
              setAt(i);
            }}
            aria-label={`Open ${p.alt}`}
            className="group block text-left cursor-zoom-in"
          >
            <span className="block overflow-hidden border border-noir-border group-hover:border-brand-purple/60 transition-colors">
              <img src={p.src} alt={p.alt} loading="lazy" className="w-full h-auto block" />
            </span>
            <span className="mt-2 block text-[11px] font-medium uppercase tracking-[0.18em] text-ink/40 group-hover:text-ink transition-colors">
              {p.note}
            </span>
          </button>
        ))}
      </div>

      {/* On document.body, so no page header can sit above it */}
      {open && createPortal(
        <div
          ref={overlay}
          role="dialog"
          aria-modal="true"
          aria-label={pages[at].alt}
          onClick={() => setAt(null)}
          className="fixed inset-0 z-[100] overflow-auto bg-black/90 backdrop-blur-sm cursor-zoom-out"
        >
          <button
            ref={close}
            type="button"
            onClick={() => setAt(null)}
            aria-label="Close"
            className="fixed top-4 right-4 z-10 p-2 bg-noir-900 border border-noir-border text-ink/70 hover:text-ink transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-disabled={at === 0}
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label="Previous page"
            className={`${arrow} left-3`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-disabled={at === TOTAL - 1}
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label="Next page"
            className={`${arrow} right-3`}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <div className="min-h-full flex flex-col items-center justify-center px-14 py-12">
            <div onClick={(e) => e.stopPropagation()} className="cursor-default">
              <img
                key={pages[at].src}
                src={pages[at].src}
                alt={pages[at].alt}
                className="block mx-auto w-auto h-auto max-w-full md:max-w-3xl border border-noir-border"
              />
              <p className="mt-4 text-center text-xs font-medium uppercase tracking-[0.18em] text-ink/50">
                {pages[at].note} &middot; {at + 1} of {TOTAL}
              </p>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
};
