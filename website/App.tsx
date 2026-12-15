import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, ArrowUpRight } from 'lucide-react';
import { Section } from './components/Section';
import { Button } from './components/ui/Button';
import { CUBE_CLIP, HumanLoopFramings, LoopClip, Screenshot, WORKSPACE_SHOT } from './components/pageParts';
import { ComicActions } from './components/ComicPage';
import { ANTHOLOGY, COMICS, downloadSize, downloadUrl, fullResUrl } from './data/comics';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // Only intercept internal hash links
    if (href.startsWith('#')) {
      e.preventDefault();
      const targetId = href.replace('#', '');
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
      // Always close menu after clicking a link
      setIsMenuOpen(false);
    }
  };

  const navLinks = [
    { label: 'Studio', href: '#studio' },
    { label: 'Anthology', href: '#anthology' },
    { label: 'Humancode', href: '#humancode' },
    { label: 'Findings', href: '#findings' },
    { label: 'Beyond comics', href: '/beyond-comics' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#connect' },
  ];

  return (
    <div className="min-h-screen bg-noir-900 text-ink/90 selection:bg-brand-purple selection:text-white overflow-x-hidden">

      {/* Background Grid */}
      <div className="fixed inset-0 grid-bg pointer-events-none z-0 opacity-20" />

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${scrolled ? 'bg-noir-900/90 backdrop-blur-md border-noir-border' : 'bg-transparent border-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a
            href="#top"
            onClick={(e) => handleScroll(e, '#top')}
            className="flex items-baseline gap-2 z-50"
          >
            <span className="text-xl font-semibold tracking-tight text-ink lowercase">zhudiyo</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-purple self-center" />
            <span className="hidden lg:inline text-[11px] font-medium tracking-[0.2em] uppercase text-ink/40">from CIL Studio</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-5 lg:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="text-xs font-medium uppercase tracking-[0.18em] text-ink/50 hover:text-ink transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-ink z-50"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        {isMenuOpen && (
          <div className="fixed inset-0 bg-noir-900 z-40 flex flex-col items-center justify-center space-y-8 md:hidden">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="text-2xl font-medium text-ink hover:text-brand-purple transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      <main className="relative z-10 pt-20">

        {/* Section 1: Hero */}
        <Section id="top" className="min-h-[88vh] flex flex-col justify-center border-none" borderTop={false}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-8">
                <span className="w-2 h-2 rounded-full bg-brand-purple" />
                <span className="text-xs font-medium tracking-[0.25em] uppercase text-ink/50">
                  From CIL Studio &middot; by Lee Ackerman
                </span>
              </div>

              <h1 className="text-6xl md:text-8xl font-bold text-ink mb-4 tracking-tight lowercase leading-[0.95]">
                zhudiyo
              </h1>
              <p className="text-sm font-medium tracking-[0.2em] uppercase text-ink/40 mb-8">
                ZHOO &middot; dee &middot; yoh &nbsp;&middot;&nbsp; like &ldquo;studio,&rdquo; said a
                little differently
              </p>

              <p className="text-2xl md:text-3xl text-ink max-w-2xl font-light mb-8 leading-snug">
                A comic studio that amplifies craft, not output.
              </p>

              <p className="text-base md:text-lg text-ink/60 max-w-xl font-light mb-10 leading-relaxed">
                Zhudiyo is software for making comics, designed and built by Lee Ackerman. A person
                works with a team of AI agents across six stages, by hand, with AI, or handing a
                step over, and stays the author throughout. Its first anthology, The Human Loop, is
                complete: three comics about the futures AI is building.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button icon href="/beyond-comics">What it taught about working with AI</Button>
                <Button variant="secondary" href="#anthology">Read the comics</Button>
              </div>
            </div>

            {/* The anthology and its three comics */}
            <div className="lg:col-span-5">
              <a
                href="#anthology"
                onClick={(e) => handleScroll(e, '#anthology')}
                className="block mx-auto w-full max-w-[22rem] lg:max-w-[26rem]"
                aria-label="The Human Loop and its three comics"
              >
                {/* Four covers, one size: two columns, the right one set lower */}
                <div className="grid grid-cols-2 gap-4 md:gap-5">
                  {[
                    [
                      ['/assets/studio/token-hustle.jpg', 'Token Hustle cover'],
                      ['/assets/studio/off-centre.jpg', 'Off Centre cover'],
                    ],
                    [
                      ['/assets/studio/mango-ball.jpg', 'Mango Ball cover'],
                      [ANTHOLOGY.cover, 'The Human Loop cover'],
                    ],
                  ].map((col, c) => (
                    <div key={c} className={`space-y-4 md:space-y-5 ${c === 1 ? 'mt-[22%]' : ''}`}>
                      {col.map(([src, alt]) => (
                        <div
                          key={src}
                          className="aspect-[2/3] overflow-hidden border border-ink/20 bg-noir-800 shadow-2xl shadow-black/60"
                        >
                          <img src={src} alt={alt} className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </a>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-10 left-6 animate-bounce hidden md:block">
            <ChevronDown className="text-ink/30" />
          </div>
        </Section>

        {/* Section: The Studio */}
        <Section id="studio">
          <div className="max-w-4xl">
            <div>
              <span className="block text-xs font-medium tracking-[0.25em] uppercase text-brand-purple mb-8">
                The Studio
              </span>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05] text-ink mb-8">
                A studio. Not a comic generator.
              </h2>
              <div className="space-y-6 text-lg text-ink/60 font-light leading-relaxed">
                <p>
                  The easy version of &ldquo;AI makes a comic&rdquo; is a prompt and a render: you
                  ask, it produces, you ship. It comes out competent, fast, and indistinguishable
                  from everyone else who typed something similar. No point of view, because none
                  was ever required to make it.
                </p>
                <p className="text-ink/80">
                  There is no other studio quite like Zhudiyo, and it was not modelled on one. It
                  was designed around the work itself: six stages, from pitch to production, each
                  holding a piece of work a person can open and change. At every stage the creator chooses where to work by hand, where to
                  work with AI, and where to hand over. A simple test: take the AI out of a
                  generator and nothing is left. Take it out of a studio and every stage is still
                  there to work in.
                </p>
                <p>
                  I designed the studio and its editors, and built them with coding agents working
                  to my specifications. Most of the design work was in the details: what each stage
                  produces, how one stage hands its work to the next, what a person needs in front
                  of them to judge it, and what each agent needs to do one job well. Much of it was
                  designed, used, and then redesigned.
                </p>
              </div>
            </div>
          </div>

          {/* North star */}
          <div className="mt-14 max-w-3xl border-l-2 border-brand-purple pl-6">
            <p className="text-2xl md:text-3xl text-ink font-light leading-snug">
              The north star: every creative choice is{' '}
              <span className="text-brand-yellow">owned</span>, not{' '}
              <span className="italic">defaulted</span>.
            </p>
          </div>

          {/* The studio itself */}
          <div className="mt-16 max-w-5xl">
            <Screenshot shot={WORKSPACE_SHOT} />
            <div className="mt-12 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <LoopClip clip={CUBE_CLIP} />
              <div>
                <h3 className="text-2xl font-semibold text-ink tracking-tight mb-4">
                  The Studio Cube
                </h3>
                <p className="text-lg text-ink/60 font-light leading-relaxed">
                  One cube with six faces, one for each stage, and a lead agent on each face.
                  Turning the cube is how I move from one stage of the work to the next.
                </p>
                <a
                  href="https://medium.com/digit-l/a-conversation-with-dimensions-c70e4e2266d6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.18em] text-brand-purple hover:text-ink transition-colors"
                >
                  How the cube came to be
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </Section>

        {/* Section: The Anthology */}
        <Section id="anthology">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-12">
              <span className="text-xs font-medium tracking-[0.25em] uppercase text-brand-purple">
                The Anthology
              </span>
              <span className="text-xs font-medium tracking-[0.2em] uppercase text-brand-yellow">
                Complete &middot; 2026
              </span>
            </div>

            <div className="grid md:grid-cols-12 gap-10 lg:gap-16 items-start mb-16">
              <div className="md:col-span-4">
                <img
                  src={ANTHOLOGY.cover}
                  alt="The Human Loop cover"
                  className="w-full max-w-xs md:max-w-none h-auto block border border-noir-border shadow-2xl shadow-black/60"
                  loading="lazy"
                />
              </div>
              <div className="md:col-span-8">
                  <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05] text-ink mb-6">
                    {ANTHOLOGY.title}
                  </h2>
                  <div className="space-y-5 text-lg text-ink/60 font-light leading-relaxed">
                    <p className="text-xl md:text-2xl text-ink leading-snug">
                      These comics are about the futures AI is building. The trajectories we&rsquo;re
                      on. The ones we could be on. The ones we are choosing, sometimes without noticing.
                    </p>
                    <p>
                      Why comics? Because stories carry what arguments cannot: the feeling of what it
                      would actually be like to live inside a future. An agent living on a token budget.
                      A data centre&rsquo;s draw on a town&rsquo;s water. A fairness rule for teams of
                      humans and AI. Each one is an idea from AI research, made concrete enough to be
                      felt and argued over.
                    </p>
                    <p>
                      That is the kind of AI literacy these comics are after: not how to prompt, but how
                      to see what is being built, and have a say in it.
                    </p>
                    <p>
                      Three comics in a 103-page book, each in its own visual style. Read them one at a time
                      {downloadUrl(ANTHOLOGY) ? ', or take the whole book.' : '.'}
                    </p>
                  </div>
                  {downloadUrl(ANTHOLOGY) && (
                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                      <a
                        href={downloadUrl(ANTHOLOGY)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.18em] text-brand-purple hover:text-ink transition-colors"
                      >
                        Download the anthology ({downloadSize(ANTHOLOGY)})
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                      {fullResUrl(ANTHOLOGY) && (
                        <a
                          href={fullResUrl(ANTHOLOGY)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-medium uppercase tracking-[0.18em] text-ink/45 hover:text-ink transition-colors"
                        >
                          Full resolution ({ANTHOLOGY.fileSizeLabel})
                        </a>
                      )}
                    </div>
                  )}

              </div>
            </div>

            {/* The three comics, in release order */}
            <div className="grid md:grid-cols-3 gap-px bg-noir-border border border-noir-border">
              {COMICS.map((c) => (
                <div key={c.slug} className="bg-noir-900 p-6 md:p-8 flex flex-col">
                  <a href={`/${c.slug}`} className="block group mb-7">
                    <img
                      src={c.cover}
                      alt={c.coverAlt}
                      className="w-full h-auto block border border-noir-border shadow-2xl shadow-black/60 transition-opacity duration-500 opacity-90 group-hover:opacity-100"
                      loading="lazy"
                    />
                  </a>
                  <span className="block text-xs font-medium uppercase tracking-[0.2em] text-brand-yellow mb-4">
                    {c.status}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-ink mb-4">
                    {c.title}
                  </h3>
                  <div className="flex-1 text-ink/70 font-light leading-relaxed">{c.teaser}</div>
                  <ComicActions comic={c} className="mt-7" showMeta={false} />
                  <a
                    href={`/${c.slug}`}
                    className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-ink/45 hover:text-ink transition-colors"
                  >
                    Preview the first pages
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>

            <a
              href="/humancode"
              className="mt-10 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.18em] text-brand-purple hover:text-ink transition-colors"
            >
              Read the anthology&rsquo;s preface
              <ArrowUpRight className="w-4 h-4" />
            </a>

            {/* Earlier work: the 2025 novellas */}
            <div className="border-t border-noir-border mt-16 pt-12">
              <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-ink/40 mb-4">
                Earlier work
              </h3>
              <p className="max-w-2xl text-lg text-ink/60 font-light leading-relaxed mb-10">
                Two graphic novellas from 2025, made before the studio existed. The agents were
                orchestrated by hand, and that process is what Zhudiyo was built from.
              </p>
              <div className="grid md:grid-cols-2 gap-8">
                {[
                  {
                    title: 'The Steward',
                    cover: '/assets/steward-cover.jpg',
                    pdf: '/assets/The-Steward.pdf',
                    logline:
                      'A city-governing AI optimizes for human happiness, and quietly redraws the line between care and control.',
                  },
                  {
                    title: 'Fork the Vote',
                    cover: '/assets/fork-the-vote-cover.jpg',
                    pdf: '/assets/Fork-the-Vote.pdf',
                    logline:
                      'Liquid democracy, handed to agents, until the ballot box becomes a black box.',
                  },
                ].map((w) => (
                  <a
                    key={w.title}
                    href={w.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex gap-6 items-start"
                  >
                    <img
                      src={w.cover}
                      alt={`${w.title} cover`}
                      className="w-24 shrink-0 aspect-[2/3] object-cover border border-noir-border opacity-90 group-hover:opacity-100 group-hover:border-brand-purple/60 transition-all duration-500"
                      loading="lazy"
                    />
                    <div>
                      <h4 className="text-xl font-semibold text-ink tracking-tight mb-1">{w.title}</h4>
                      <span className="block text-[11px] font-medium uppercase tracking-[0.2em] text-ink/40 mb-3">
                        Graphic novella &middot; 2025
                      </span>
                      <p className="text-sm text-ink/60 leading-relaxed font-light mb-3">{w.logline}</p>
                      <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-ink/45 group-hover:text-ink transition-colors">
                        Read the PDF
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* Section: Humancode */}
        <Section id="humancode">
          <div className="max-w-4xl">
            <span className="block text-xs font-medium tracking-[0.25em] uppercase text-brand-purple mb-8">
              Humancode
            </span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05] text-ink mb-8">
              Keep humans at the center of the making, and of the story.
            </h2>
            <p className="text-lg md:text-xl text-ink/60 font-light leading-relaxed max-w-2xl">
              Humancode is the studio&rsquo;s name for a single commitment: the human stays at the
              center of both how the work is made and what the work is about.
            </p>
          </div>

          {/* Two halves */}
          <div className="grid md:grid-cols-2 gap-px bg-noir-border border border-noir-border mt-16">
            <div className="bg-noir-900 p-8 md:p-10">
              <span className="block text-xs font-medium uppercase tracking-[0.2em] text-ink/40 mb-5">
                In the making
              </span>
              <p className="text-lg text-ink/80 font-light leading-relaxed">
                The machine collaborates; the human authors. Agents extend reach, not judgment. The
                creator stays the author of the work.
              </p>
            </div>
            <div className="bg-noir-900 p-8 md:p-10">
              <span className="block text-xs font-medium uppercase tracking-[0.2em] text-ink/40 mb-5">
                In the story
              </span>
              <p className="text-lg text-ink/80 font-light leading-relaxed">
                A Humancode story is never a demonstration of a technology. It is an account of what
                that technology does to, for, and through people: the future shown in a body, a
                relationship, a system someone built and someone else lives inside.
              </p>
            </div>
          </div>

          {/* The test */}
          <div className="mt-16 max-w-4xl">
            <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-ink/40 mb-8">
              The test: two questions, at every scale
            </h3>
            <div className="space-y-6">
              <div className="flex items-baseline gap-5">
                <span className="text-brand-purple text-2xl font-light leading-none select-none">
                  &mdash;
                </span>
                <p className="text-2xl md:text-3xl text-ink font-light italic">
                  Are we amplifying the creator?
                </p>
              </div>
              <div className="flex items-baseline gap-5">
                <span className="text-brand-yellow text-2xl font-light leading-none select-none">
                  &mdash;
                </span>
                <p className="text-2xl md:text-3xl text-ink font-light italic">
                  Is humanity at stake in the story?
                </p>
              </div>
            </div>
            <p className="text-base text-ink/50 font-light mt-8 max-w-xl">
              The subject doesn&rsquo;t have to be human, but humanity has to be at stake.
            </p>
          </div>

          <p className="mt-12 max-w-2xl text-base text-ink/45 font-light leading-relaxed">
            Told in distinct visual styles, at every scale, from one life up close to
            the systems that contain it.
          </p>

          <a
            href="/humancode"
            className="mt-10 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.18em] text-brand-purple hover:text-ink transition-colors"
          >
            Humancode in full: the anthology preface
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </Section>

        {/* Section: Findings */}
        <Section id="findings">
          <div className="max-w-4xl">
            <span className="block text-xs font-medium tracking-[0.25em] uppercase text-brand-purple mb-8">
              What the work showed
            </span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05] text-ink mb-8">
              The same models can industrialize making or return it to craft.
            </h2>
            <p className="text-xl md:text-2xl text-ink font-light italic leading-snug mb-8">
              The difference is designed, in the tools and in each choice inside them.
            </p>
            <p className="max-w-2xl text-lg text-ink/60 font-light leading-relaxed">
              Most talk about AI at work starts with the machine&rsquo;s process and asks where a
              person should check it. This studio starts with the person&rsquo;s process and asks
              where AI should be invited in.
            </p>
          </div>

          <div className="mt-14 max-w-5xl">
            <HumanLoopFramings />
          </div>

          <div className="mt-16 max-w-4xl">
            <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-ink/40 mb-8">
              What making three comics showed
            </h3>
            <ol className="space-y-5">
              {[
                'The studio took over the routing and the remembering. The choices that make a comic stayed with me.',
                'Agents did most of the doing. I still set the direction, and judged what was good.',
                'Story comes first. The research rides inside it, as something at stake in a scene.',
              ].map((t, i) => (
                <li key={t} className="flex items-baseline gap-5">
                  <span className="text-xs font-medium tracking-[0.2em] text-brand-purple">
                    0{i + 1}
                  </span>
                  <p className="text-xl md:text-2xl text-ink font-light leading-snug">{t}</p>
                </li>
              ))}
            </ol>

            <a
              href="/findings"
              className="mt-10 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.18em] text-brand-purple hover:text-ink transition-colors"
            >
              Read the findings
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <div className="mt-14 pt-10 border-t border-noir-border">
              <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-ink/40 mb-6">
                Beyond comics
              </h3>
              <p className="max-w-2xl text-lg text-ink/60 font-light leading-relaxed">
                Comics are subjective, abstract and deeply creative, which makes them a hard test
                for working with AI. I believe what this work taught supports taking on the
                challenges of craft in other fields: wherever the work is creative and has to move
                from the abstract to the concrete.
              </p>
              <a
                href="/beyond-comics"
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.18em] text-brand-purple hover:text-ink transition-colors"
              >
                What this taught about working with AI
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </Section>

        {/* Section: About */}
        <Section id="about">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-4">
              <div className="aspect-[3/4] overflow-hidden border border-noir-border">
                <img
                  src="/assets/lee-ackerman.jpg"
                  alt="Lee Ackerman"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="md:col-span-8">
              <span className="block text-xs font-medium tracking-[0.25em] uppercase text-brand-purple mb-6">
                About
              </span>
              <h3 className="text-3xl md:text-5xl font-bold text-ink mb-6 tracking-tight">
                Lee Ackerman
              </h3>
              <div className="space-y-5 text-lg text-ink/65 font-light leading-relaxed">
                <p>
                  Lee Ackerman designed and built Zhudiyo, and made the three comics of The Human
                  Loop in it. The work is independent of his day job, where he advises leaders on
                  how their people, teams and organizations work with AI.
                </p>
                <p>
                  He has worked in software since 1996: as an engineer, then nine years at IBM in
                  product management and enablement, where he led cross-organizational teams and
                  was named on three patents, then as co-founder and CTO of a software tooling
                  company. Since then he has led consulting practices at Deloitte Digital and
                  TEKsystems, directed digital strategy at a polytechnic, and advised executives on
                  AI strategy.
                </p>
                <p>
                  He started building with AI by making things: apps, an animated film, then
                  comics. Zhudiyo is where that work converged, and it is the subject of his 2026
                  M.A. thesis in Artificial Intelligence &amp; Societies. He also holds a Master of
                  Educational Technology from the University of British Columbia.
                </p>
                <p>
                  He is exploring how we can embrace craft as we work with AI, and advancing a{' '}
                  <em className="not-italic text-ink">human loop</em>: one where the person leads
                  the making and invites AI in to help create.
                </p>
              </div>

              {/* How the studio was built */}
              <h4 className="mt-10 text-xs font-medium uppercase tracking-[0.2em] text-ink/40 mb-4">
                How Zhudiyo was built
              </h4>
              <dl className="grid sm:grid-cols-2 gap-px bg-noir-border border border-noir-border">
                {[
                  [
                    'AI-native in its design',
                    'Designed from the start for a person and agents to work in the same stages, on the same record.',
                  ],
                  [
                    'Built from specifications',
                    'I wrote the specifications. Coding agents built to them, and I tested what they made by using it.',
                  ],
                  [
                    'Agents inside the studio',
                    'Each stage has its own agents, each with a narrow job, for the creator to work with or leave aside.',
                  ],
                  [
                    'Plain code where it counts',
                    'Some of the best capabilities, the page layout editor and the Drawing Board among them, were built with agents and run as ordinary code, with no model at all.',
                  ],
                ].map(([t, d]) => (
                  <div key={t} className="bg-noir-900 p-5">
                    <dt className="text-base font-semibold text-ink mb-2">{t}</dt>
                    <dd className="text-sm text-ink/55 font-light leading-relaxed">{d}</dd>
                  </div>
                ))}
              </dl>

              {/* CIL Studio */}
              <div className="mt-10 pt-8 border-t border-noir-border">
                <h4 className="text-xs font-medium uppercase tracking-[0.2em] text-ink/40 mb-4">
                  CIL Studio
                </h4>
                <p className="text-base text-ink/60 font-light leading-relaxed">
                  CIL Studio is Lee&rsquo;s human-centred AI practice, and the home of this work.
                  Zhudiyo is its first product.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* Section: Writing & Research */}
        <Section id="writing">
          <div className="max-w-4xl mb-14">
            <span className="block text-xs font-medium tracking-[0.25em] uppercase text-brand-purple mb-8">
              Writing
            </span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05] text-ink mb-8">
              Essays and papers.
            </h2>
            <p className="text-lg text-ink/60 font-light leading-relaxed max-w-2xl">
              On the method, and the research underneath it.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-px bg-noir-border border border-noir-border">
            <a
              href="/findings"
              className="group md:col-span-2 bg-noir-900 p-8 flex flex-col transition-colors hover:bg-noir-800"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-brand-purple">
                  M.A. thesis &middot; 2026
                </span>
                <ArrowUpRight className="w-4 h-4 text-ink/30 group-hover:text-ink transition-colors" />
              </div>
              <h3 className="text-xl font-semibold text-ink mb-2">The AI-Native Comic Studio</h3>
              <p className="text-sm text-ink/55 leading-relaxed font-light max-w-2xl">
                Distributed orchestration and scalable creativity in the making of The Human Loop.
                Highlights and insights here; full text to follow.
              </p>
            </a>
            {/* Three essays on how the studio came to be, in reading order */}
            <div className="md:col-span-2 grid md:grid-cols-3 gap-px bg-noir-border">
              {[
                {
                  title: 'I Was the Orchestration Layer',
                  blurb:
                    'Making two comics across disconnected AI tools, and where my attention went.',
                  href: 'https://medium.com/digit-l/i-was-the-orchestration-layer-c71eacf1cbae',
                },
                {
                  title: 'What Does the Work Need?',
                  blurb:
                    'I went looking for a better tool to get past manual AI orchestration. The tool was never the issue.',
                  href: 'https://medium.com/digit-l/what-does-the-work-need-b80b13a06ba5',
                },
                {
                  title: 'A Conversation With Dimensions',
                  blurb:
                    'The Studio Cube: an evolving design for working with many AI agents without being overwhelmed, lost or wasteful.',
                  href: 'https://medium.com/digit-l/a-conversation-with-dimensions-c70e4e2266d6',
                },
              ].map((a, i) => (
                <a
                  key={a.title}
                  href={a.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-noir-900 p-8 flex flex-col transition-colors hover:bg-noir-800"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-brand-purple">
                      Building the studio &middot; {i + 1}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-ink/30 group-hover:text-ink transition-colors" />
                  </div>
                  <h3 className="text-xl font-semibold text-ink mb-2">{a.title}</h3>
                  <p className="text-sm text-ink/55 leading-relaxed font-light">{a.blurb}</p>
                </a>
              ))}
            </div>
            {[
              {
                kind: 'Essay · Medium',
                title: 'The Oldest Future',
                blurb: 'Why the most interesting thing AI can do is amplify craft, not replace it.',
                href: 'https://medium.com/digit-l/the-oldest-future-bef254082c02',
              },
              {
                kind: 'Essay · Medium',
                title: 'Beyond the Chat Box',
                blurb: 'What building a multi-agent studio taught me about human-centered AI.',
                href: 'https://medium.com/digit-l/beyond-the-chat-box-what-building-a-multi-agent-studio-taught-me-about-human-centered-ai-396dc89331de',
              },
              {
                kind: 'Paper · arXiv',
                title: 'The Workflow as Medium',
                blurb: 'A framework for navigating human–AI co-creation.',
                href: 'https://arxiv.org/abs/2511.18182',
              },
              {
                kind: 'Paper · arXiv',
                title: 'Perceptions of Responsible Agentic AI',
                blurb: 'How organizations actually perceive agentic AI, and where the gaps are.',
                href: 'https://arxiv.org/abs/2504.11564',
              },
            ].map((a) => (
              <a
                key={a.title}
                href={a.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-noir-900 p-8 flex flex-col transition-colors hover:bg-noir-800"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-brand-purple">
                    {a.kind}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-ink/30 group-hover:text-ink transition-colors" />
                </div>
                <h3 className="text-xl font-semibold text-ink mb-2">{a.title}</h3>
                <p className="text-sm text-ink/55 leading-relaxed font-light">{a.blurb}</p>
              </a>
            ))}
          </div>
        </Section>

        {/* Section: The Invitation */}
        <Section id="connect">
          <div className="max-w-3xl">
            <span className="block text-xs font-medium tracking-[0.25em] uppercase text-brand-purple mb-8">
              The Invitation
            </span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-ink mb-8 leading-[1.05]">
              Compare notes.
            </h2>
            <div className="space-y-6 text-lg md:text-xl text-ink/65 font-light leading-relaxed mb-10">
              <p>
                Today Zhudiyo is working software with one user: me. The next version is in
                progress: refined, optimized and extended, hosted, and publicly available. As it
                takes shape, I&rsquo;d like to hear from three kinds of people.
              </p>
              <p>
                <span className="text-ink font-normal">On the product:</span> if you make things,
                in comics or any other craft, and want a studio like this for your own work.
              </p>
              <p>
                <span className="text-ink font-normal">On the research:</span> if you study how
                people and AI create together, and want to compare notes, test these findings, or
                run the reader study they still need.
              </p>
              <p>
                <span className="text-ink font-normal">On the practice:</span> if you are working
                out how people and AI share work that depends on craft and judgment, in any field,
                I&rsquo;d like to trade what we are each seeing.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <Button icon href="mailto:lee@cilstudio.tech">
                lee@cilstudio.tech
              </Button>
              <Button
                variant="secondary"
                href="https://www.linkedin.com/in/ackermanlee/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Connect on LinkedIn
              </Button>
            </div>
          </div>
        </Section>

      </main>

      <footer className="relative z-10 border-t border-noir-border py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-lg font-semibold tracking-tight text-ink lowercase">zhudiyo</span>
              <span className="w-1.5 h-1.5 rounded-full bg-brand-purple self-center" />
              <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-ink/40">from CIL Studio</span>
            </div>
            <p className="text-ink/50 text-sm max-w-sm font-light">
              A comic studio that amplifies craft, not output. The first product from CIL
              Studio, a human-centred AI practice.
            </p>
          </div>
          <div className="flex flex-col md:items-end gap-3">
            <div className="flex gap-6 text-xs font-medium uppercase tracking-[0.18em] text-ink/50">
              <a
                href="https://www.linkedin.com/in/ackermanlee/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink transition-colors"
              >
                LinkedIn
              </a>
              <a href="mailto:lee@cilstudio.tech" className="hover:text-ink transition-colors">
                lee@cilstudio.tech
              </a>
            </div>
            <p className="text-ink/30 text-xs">© 2026 CIL Studio. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
