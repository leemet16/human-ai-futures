import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Maximize2, Pause, Play, X } from 'lucide-react';

/**
 * Parts shared by the /findings and /beyond-comics pages (and the home page's
 * findings section): type styles, screenshots with their viewer, the two
 * framings of the loop, and the standalone page shell.
 */

export const label = 'block text-xs font-medium tracking-[0.25em] uppercase text-brand-purple mb-6';
export const h2 = 'text-3xl md:text-4xl font-bold tracking-tight leading-[1.1] text-ink mb-8';
export const body = 'text-lg text-ink/70 font-light leading-relaxed';
export const block = 'mt-16 border-t border-noir-border pt-12';

/** A screenshot of the studio, with a caption. Files live in public/assets/studio/screens. */
export interface Shot {
  src: string;
  alt: string;
  caption: string;
  /** Dense, near-square captures: show only the top on the page, the whole in the viewer. */
  tall?: boolean;
}

export const shot = (file: string, alt: string, caption: string, tall = false): Shot => ({
  src: `/assets/studio/screens/${file}.jpg`,
  alt,
  caption,
  tall,
});

/**
 * A screenshot on the page, and a viewer that opens over it on click: the
 * image at full size (scrollable if taller than the window), closed by Esc,
 * the close button, or a click outside the image.
 */
export const Screenshot: React.FC<{ shot: Shot; className?: string }> = ({
  shot: s,
  className = '',
}) => {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      // One control in the dialog: keep focus on it.
      if (e.key === 'Tab') {
        e.preventDefault();
        close.current?.focus();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    close.current?.focus();
    const opener = trigger.current;
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      opener?.focus();
    };
  }, [open]);

  return (
    <figure className={className}>
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Enlarge: ${s.alt}`}
        className={`group relative block w-full overflow-hidden border border-noir-border cursor-zoom-in transition-colors hover:border-brand-purple/60 ${
          s.tall ? 'max-h-[26rem]' : ''
        }`}
      >
        <img src={s.src} alt={s.alt} className="w-full h-auto block" loading="lazy" />
        {s.tall && (
          <span className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-noir-900 to-transparent" />
        )}
        <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-2 px-3 py-1.5 bg-noir-900/85 border border-noir-border text-[11px] font-medium uppercase tracking-[0.18em] text-ink/70 group-hover:text-ink transition-colors">
          <Maximize2 className="w-3 h-3" />
          Enlarge
        </span>
      </button>
      <figcaption className="mt-3 text-sm text-ink/45 font-light leading-relaxed">
        {s.caption}
      </figcaption>

      {/* On document.body, so no page header can sit above it */}
      {open && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={s.alt}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] overflow-auto bg-black/90 backdrop-blur-sm cursor-zoom-out"
        >
          <button
            ref={close}
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="fixed top-4 right-4 z-10 p-2 bg-noir-900 border border-noir-border text-ink/70 hover:text-ink transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="min-h-full flex flex-col items-center justify-center px-4 py-16">
            <div onClick={(e) => e.stopPropagation()} className="cursor-default">
              <img
                src={s.src}
                alt={s.alt}
                className="block mx-auto w-auto h-auto max-w-full border border-noir-border"
              />
              <p className="mt-4 mx-auto max-w-3xl text-center text-sm text-ink/60 font-light leading-relaxed">
                {s.caption}
              </p>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </figure>
  );
};

/** A short silent recording. Files live in public/assets/studio/motion as <file>.mp4 and <file>.jpg. */
export interface Clip {
  file: string;
  alt: string;
  caption?: string;
}

/**
 * A looping recording that plays while it is on screen, with a pause button.
 * For readers who ask for reduced motion it stays on its still until played.
 */
export const LoopClip: React.FC<{ clip: Clip; className?: string }> = ({ clip, className = '' }) => {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  /** The reader has chosen: scrolling no longer starts it. */
  const held = useRef(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    held.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) v.pause();
        else if (!held.current) v.play().catch(() => {});
      },
      { threshold: 0.4 },
    );
    seen.observe(v);
    return () => seen.disconnect();
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    held.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <figure className={className}>
      <div className="relative border border-noir-border">
        <video
          ref={video}
          src={`/assets/studio/motion/${clip.file}.mp4`}
          poster={`/assets/studio/motion/${clip.file}.jpg`}
          aria-label={clip.alt}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="w-full h-auto block"
          width={1080}
          height={1062}
          preload="metadata"
          muted
          loop
          playsInline
        />
        <button
          type="button"
          onClick={toggle}
          className="absolute right-3 bottom-3 inline-flex items-center gap-2 px-3 py-1.5 bg-noir-900/85 border border-noir-border text-[11px] font-medium uppercase tracking-[0.18em] text-ink/70 hover:text-ink transition-colors"
        >
          {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          {playing ? 'Pause' : 'Play'}
        </button>
      </div>
      {clip.caption && (
        <figcaption className="mt-3 text-sm text-ink/45 font-light leading-relaxed">
          {clip.caption}
        </figcaption>
      )}
    </figure>
  );
};

export const CUBE_CLIP: Clip = {
  file: 'studio-cube',
  alt: 'The Studio Cube turning from one stage to the next, each face holding a conversation with that stage’s lead agent',
};

export const WORKSPACE_SHOT = shot(
  'workspace',
  'Zhudiyo’s screen: the Stack, the Studio Cube and the creative brief editor',
  'Zhudiyo at the Pitch stage of Mango Ball. Left, the Stack lists the work by stage. Centre, the Studio Cube, on the conversation with the stage’s lead. Right, the editor for the creative brief.',
);

/** The two framings, side by side. Also used by the home page's findings section. */
export const HumanLoopFramings: React.FC = () => (
  <div className="grid md:grid-cols-2 gap-px bg-noir-border border border-noir-border">
    <div className="bg-noir-900 p-8 md:p-10">
      <span className="block text-xs font-medium uppercase tracking-[0.2em] text-ink/40 mb-5">
        The usual framing
      </span>
      <h3 className="text-xl font-semibold text-ink/60 mb-3">Human in the loop</h3>
      <p className="text-base text-ink/55 font-light leading-relaxed">
        A person is placed inside an automated process to approve or correct its steps. The process
        belongs to the machine.
      </p>
    </div>
    <div className="bg-noir-900 p-8 md:p-10">
      <span className="block text-xs font-medium uppercase tracking-[0.2em] text-brand-yellow mb-5">
        This project&rsquo;s framing
      </span>
      <h3 className="text-xl font-semibold text-ink mb-3">The human loop</h3>
      <p className="text-base text-ink/80 font-light leading-relaxed">
        People have always worked in a loop of their own. AI joins that loop where it helps. The
        process belongs to the person.
      </p>
      <p className="mt-5 text-sm font-medium tracking-[0.12em] text-ink/50">
        make &rarr; look &rarr; judge &rarr; adjust
      </p>
    </div>
  </div>
);

/** 2025 against 2026: the two roles, side by side. */
export const ConductorAndArchitect: React.FC = () => (
  <div className="grid md:grid-cols-2 gap-px bg-noir-border border border-noir-border my-10">
    <div className="bg-noir-900 p-8">
      <span className="block text-xs font-medium uppercase tracking-[0.2em] text-ink/40 mb-5">
        2025 &middot; Two graphic novellas, made with separate AI tools
      </span>
      <h3 className="text-xl font-semibold text-ink/60 mb-3">Conductor</h3>
      <p className="text-base text-ink/55 font-light leading-relaxed">
        I routed every piece of work by hand between chat windows and tools, and held the
        state of the project in my head.
      </p>
    </div>
    <div className="bg-noir-900 p-8">
      <span className="block text-xs font-medium uppercase tracking-[0.2em] text-brand-yellow mb-5">
        2026 &middot; Three comics, made in the studio
      </span>
      <h3 className="text-xl font-semibold text-ink mb-3">Networked Architect</h3>
      <p className="text-base text-ink/80 font-light leading-relaxed">
        I designed the network of workers, work and shared data, then worked inside it.
        Routing and remembering went to the structure. My hand moved closer to the
        decisions that fix the result.
      </p>
    </div>
  </div>
);

/** Header, article column and back link for a standalone page. */
export const StandalonePage: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => {
  useEffect(() => {
    const prev = document.title;
    document.title = `${title} · Zhudiyo`;
    window.scrollTo(0, 0);
    return () => {
      document.title = prev;
    };
  }, [title]);

  return (
    <div className="min-h-screen bg-noir-900 text-ink/90 selection:bg-brand-purple selection:text-white overflow-x-hidden">
      <div className="fixed inset-0 grid-bg pointer-events-none z-0 opacity-20" />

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
          {children}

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

/** The thesis, cited the same way at the foot of both pages. */
export const ThesisSource: React.FC = () => (
  <p className="mt-8 text-sm text-ink/50 font-light leading-relaxed">
    Source: Lee Ackerman,{' '}
    <em>
      The AI-Native Comic Studio: Distributed Orchestration and Scalable Creativity in the
      Production of &ldquo;The Human Loop&rdquo; Anthology
    </em>
    , M.A. thesis, Media University of Applied Sciences, Berlin, 2026. Full text to follow.
  </p>
);
