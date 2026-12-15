import React, { useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Button } from './ui/Button';
import {
  Comic,
  discussMailto,
  downloadSize,
  downloadUrl,
  fullResUrl,
} from '../data/comics';
import { SamplePages } from './SamplePages';

/** Download the comic (web edition, or full resolution), plus the place-in-the-anthology line. */
export const ComicActions: React.FC<{
  comic: Comic;
  className?: string;
  /** The place-in-the-anthology line. Off on the home page, where all three comics sit together. */
  showMeta?: boolean;
}> = ({ comic, className = '', showMeta = true }) => {
  const download = downloadUrl(comic);
  const size = downloadSize(comic);
  const fullRes = fullResUrl(comic);
  const quiet =
    'text-xs font-medium uppercase tracking-[0.18em] text-ink/45 hover:text-ink transition-colors';
  return (
    <div className={className}>
      {download && (
        <div className={`flex flex-wrap items-center gap-4 ${showMeta ? 'mb-5' : ''}`}>
          <Button
            icon
            className="shrink-0 whitespace-nowrap"
            href={download}
            target="_blank"
            rel="noopener noreferrer"
          >
            {/* On a home card the title is just above, and the long label would not fit */}
            Download{showMeta ? ` ${comic.title}` : <span className="sr-only"> {comic.title}</span>}
            {size ? ` (${size})` : ''}
          </Button>
          {fullRes && (
            <a href={fullRes} target="_blank" rel="noopener noreferrer" className={quiet}>
              Full resolution{comic.fileSizeLabel ? ` (${comic.fileSizeLabel})` : ''}
            </a>
          )}
        </div>
      )}
      {showMeta && <p className="text-sm text-ink/45 font-light">{comic.meta}</p>}
    </div>
  );
};

/** The comic is finished; conversation about it stays open. */
const ComicDiscussion: React.FC<{ comic: Comic }> = ({ comic }) => (
  <div>
    <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-ink/40 mb-6">
      Discussion welcome
    </h2>
    <p className="text-lg text-ink/70 font-light leading-relaxed">
      The comic is finished, and so is the anthology it belongs to. Discussion is always welcome.
    </p>
    <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
      <Button
        variant="secondary"
        icon
        className="shrink-0 whitespace-nowrap"
        href={discussMailto(comic)}
      >
        Email me
      </Button>
      <a
        href={discussMailto(comic)}
        className="text-sm text-ink/45 font-light hover:text-ink transition-colors"
      >
        lee@cilstudio.tech
      </a>
    </div>
  </div>
);

/** The studio behind the comic. */
const ComicStudio: React.FC<{ comic: Comic }> = ({ comic }) => (
  <div>
    <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-ink/40 mb-6">
      About the studio
    </h2>
    <div className="space-y-5 text-lg text-ink/70 font-light leading-relaxed">{comic.studio}</div>
    <a
      href="/humancode"
      className="mt-8 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.18em] text-brand-purple hover:text-ink transition-colors"
    >
      The full thinking behind that
      <ArrowUpRight className="w-4 h-4" />
    </a>
  </div>
);

/**
 * A comic's own page: the book, the studio behind it, and an open door.
 * Rendered by index.tsx for each comic's slug.
 */
export const ComicPage: React.FC<{ comic: Comic }> = ({ comic }) => {
  useEffect(() => {
    const prev = document.title;
    document.title = `${comic.title} · Zhudiyo`;
    window.scrollTo(0, 0);
    return () => {
      document.title = prev;
    };
  }, [comic.title]);

  return (
    <div className="min-h-screen bg-noir-900 text-ink/90 selection:bg-brand-purple selection:text-white overflow-x-hidden">
      <div className="fixed inset-0 grid-bg pointer-events-none z-0 opacity-20" />

      {/* Header */}
      <header className="relative z-10 border-b border-noir-border">
        <div className="max-w-3xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="/" className="flex items-baseline gap-2">
            <span className="text-xl font-semibold tracking-tight text-ink lowercase">zhudiyo</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-purple self-center" />
            <span className="hidden sm:inline text-[11px] font-medium tracking-[0.2em] uppercase text-ink/40">
              from CIL Studio
            </span>
          </a>
          <a
            href="/"
            className="text-xs font-medium uppercase tracking-[0.18em] text-ink/50 hover:text-ink transition-colors"
          >
            &larr; Home
          </a>
        </div>
      </header>

      <main className="relative z-10">
        <article className="max-w-3xl mx-auto px-6 py-16 md:py-24">
          <span className="block text-xs font-medium tracking-[0.2em] uppercase text-brand-yellow mb-6">
            {comic.status}
          </span>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05] text-ink mb-10">
            {comic.title}
          </h1>

          {/* Full column width: hairline detail in cover type dies below ~460px */}
          <figure className="mb-10">
            <img
              src={comic.cover}
              alt={comic.coverAlt}
              className="w-full h-auto block border border-noir-border shadow-2xl shadow-black/60"
            />
          </figure>

          <div className="mb-16">
            <div className="text-lg md:text-xl text-ink/70 font-light leading-relaxed">
              {comic.logline}
            </div>
            <ComicActions comic={comic} className="mt-8" />
          </div>

          <div className="border-t border-noir-border pt-12">
            <SamplePages comic={comic} />
          </div>

          <div className="border-t border-noir-border mt-16 pt-12">
            <ComicStudio comic={comic} />
          </div>

          <div className="border-t border-noir-border mt-16 pt-12">
            <ComicDiscussion comic={comic} />
          </div>

          {/* Back */}
          <div className="mt-16 pt-8 border-t border-noir-border">
            <a
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.18em] text-ink/50 hover:text-ink transition-colors"
            >
              &larr; Back to zhudiyo
            </a>
          </div>
        </article>
      </main>
    </div>
  );
};
