import React from 'react';
import {
  CUBE_CLIP,
  Clip,
  LoopClip,
  Screenshot,
  Shot,
  StandalonePage,
  ThesisSource,
  block,
  body,
  h2,
  label,
  shot,
} from './pageParts';

/**
 * Standalone /beyond-comics page: what building the studio taught that is not
 * about comics. Rendered by index.tsx when the path is /beyond-comics.
 *
 * The copy is the thesis overview ("Scaling work with AI without automating
 * the judgment out of it"). Change a claim or a number here only when the
 * thesis says so.
 */

/** The three findings most likely to be useful in other kinds of work. */
export const LESSONS: {
  title: string;
  body: string[];
  evidence: string[];
  ask: string;
  shots?: Shot[];
}[] = [
  {
    title: 'How much to hand over depends on how the result can be checked',
    body: [
      'In software, specifications guided the work and tests checked it. One request could run across many steps, and the coding agents went fast and far. In a comic, only reading can tell whether a line or a scene works, so each request stayed small.',
      'Even in software, good is more than what an automated test can confirm. About a third of my 2,837 turns to the coding agents while building were reports back on what the code actually did when I used it, across many iterations.',
    ],
    evidence: [
      'Agent actions released by one request, at the median: software 8, studio setup 4, comics 1',
      '73 specifications written with the coding agents',
    ],
    ask: 'Ask of any task: how much of what makes it good can be checked without a person looking?',
  },
  {
    title: 'Review works where it sits on the work, and the kind of comment matters',
    body: [
      'Comments beside the paragraph were read and acted on. Reports written from a distance were not, and a sign-off gate between stages was built and then removed.',
      'The kind of comment mattered too. Notes that tied the work to research were taken. Critics set to disagree by default were the comments I took least. Pushback inside the working conversation changed the work.',
    ],
    evidence: [
      'Research-grounding notes: 49 of 56 accepted',
      'Default critics: 9 of 47 accepted, falling 5, 4, 0 by comic',
      'Pushback in conversation: 274 times across 5,629 exchanges',
      'Cross-stage reports: 28 run, 1 acted on',
    ],
    ask: 'Ask of any oversight: does it arrive where the person is working, and what kind of comment is it?',
    shots: [
      shot(
        'grounding-notes',
        'The story map with two research comments waiting beside the beats',
        'Research-grounding notes on Mango Ball’s story map. Each ties a beat to a paper and waits beside the work to be accepted or rejected.',
        true,
      ),
    ],
  },
  {
    title: 'Build once with agents, or run agents every time',
    body: [
      'Most of what the coding agents wrote was tools and code, the means of making a comic, and much of it runs with no model at all. Running agents was the smaller part of the spend, and still the part that shaped the design, because it was metered by the request.',
      'Two examples still surprise me. The page layout editor does what I once needed Adobe InDesign for, and the Drawing Board does what I would otherwise subscribe to Miro for. Neither is a general replacement for those products. Each is tailored to what I needed and what the work needed. I designed both, and the coding agents largely built them.',
    ],
    evidence: [
      'Spend: subscriptions 84%, metered tokens 16%',
      'Agent-written tools in daily use, at no cost per use',
    ],
    ask: 'Ask of any step: does this need a model each time, or code written once?',
    shots: [
      shot(
        'drawing-board',
        'The Drawing Board: clusters of idea cards from several agents, with reactions',
        'The Drawing Board. Agents and the scrapbook add idea cards, react to them and group them; an idea that is ready is launched as a project.',
      ),
    ],
  },
];

const DESIGN_CHANGES: {
  title: string;
  body: string;
  clip?: Clip;
  shots?: Shot[];
  /** The essay that tells this part at length. */
  essay?: { title: string; href: string };
}[] = [
  {
    title: 'Specialized entries that open an editor',
    body: 'The sidebar began with an entry for every character, page and image, and it was noise. Listing every thing is the lazy answer. Cutting it down to a few specialized entries for each stage forced a better question: how should I move through what this stage holds? The answer went into the editors. Each one shows the items in its stage and how they relate, and lets me move between them and edit them in place.',
  },
  {
    title: 'An editor shaped to each piece of work, and agents shaped to match',
    body: 'Free-form documents felt right for creative work. With me and several agents writing in them they became a mess. Each stage got its own editor, over one shared data model. The same shaping reached the agents. An editor’s structure set the tools an agent could use on it, and that led to the harness around each agent: which skills, prompts, tools and history it really needed. Generic skills did little, and the specific ones took time to find. An agent given too much was slow and ate tokens.',
    shots: [
      shot(
        'story-map-brief',
        'The story map editor, with beats, characters and entities, and the creative brief beside it',
        'The story map editor. Each beat holds its place, characters and entities, with the locked creative brief beside it for reference.',
        true,
      ),
    ],
  },
  {
    title: 'From a flat chat to the Studio Cube',
    body: 'One flat chat with many agents failed. It was too much, too fast. A chat is a rectangle with a single view, and the conversation needed dimensions. The first answer was six cubes, one for each stage, each with six faces. Thirty-six faces were too many. What held is the Studio Cube: a single cube with six faces, one per stage. I talk to the lead agent on that face, and the lead engages the team behind it, consulting another agent or convening a few of them when the work calls for it. This is unflattening: seeing the work from more than one vantage.',
    clip: {
      ...CUBE_CLIP,
      caption: 'The Studio Cube, turning from one stage to the next. Each face is a conversation with that stage’s lead agent.',
    },
    essay: {
      title: 'A Conversation With Dimensions',
      href: 'https://medium.com/digit-l/a-conversation-with-dimensions-c70e4e2266d6',
    },
  },
  {
    title: 'More ways to engage an agent than chat',
    body: 'Not everything has to be a chat. A button asks an agent for a review, and its comments wait beside the text. I can accept a comment or reject it, and a suggestion I can apply. Apply opens a before-and-after view in which I choose which changes to take, so nothing is rewritten unseen. Other surfaces show where and how a piece of work has changed. A refresh rewrites a draft from the sources I pick, and some runs start on their own. Sometimes the right step is a linter in place of an agent: a quick check that warns me when a request is likely to go wrong, and guides me toward better use of the agents.',
    shots: [
      shot(
        'review-rail',
        'The creative brief with an agent’s suggestions waiting beside the text',
        'Suggestions waiting beside the creative brief, each with Apply, Accept and Reject.',
        true,
      ),
      shot(
        'apply-diff',
        'The proposed-changes view, showing the text before and after a suggestion',
        'Apply opens the same suggestion as a before-and-after view. Nothing changes until it is selected and applied.',
        true,
      ),
    ],
  },
];

const KEPT_COMING_UP: { title: string; body: string }[] = [
  {
    title: 'Mind the gap.',
    body: 'Every step from an idea to a finished piece adds detail the step above never stated. Where that step was wide, the agents filled it and the work drifted.',
  },
  {
    title: 'Find the right scope.',
    body: 'The agents solved problems well inside the frame they were given. They did not question the frame. Widening or narrowing it stayed a human job.',
  },
  {
    title: 'Pace, price and intensity.',
    body: 'Agents generate too fast, and they generate too much. The pace of the work was not sustainable: too many mornings, evenings and weekends, and that is not healthy. Price mattered as well. Watching tokens get consumed changed how I thought, even though my spend was small, and I liked working on a subscription better than paying as I went. It is why the strongest model sat outside the studio, on a subscription. Cost shapes design choices.',
  },
  {
    title: 'Mean every choice.',
    body: 'Models can revert to their defaults: overused names and overused ideas. Some of that can be avoided with mechanical approaches, such as a pool of names to draw from and a list of ones to stop using. The rest takes thoughtfulness. Avoiding the familiar is no strategy on its own, so the work is to decide, idea by idea, when to take it and when to refuse it.',
  },
];

const CRAFTS: { craft: string; decides: string }[] = [
  { craft: 'The work', decides: 'What the work can carry, and what good looks like' },
  { craft: 'The studio', decides: 'Who does what, and in which order' },
  {
    craft: 'The software',
    decides: 'What makes those decisions hold, or shows where they do not',
  },
  {
    craft: 'Amplifying',
    decides: 'What the studio is set to multiply, and under what limits',
  },
];

export const BeyondComicsPage: React.FC = () => (
  <StandalonePage title="Beyond comics">
    <span className={label}>Beyond comics</span>
    <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05] text-ink mb-8">
      What making comics taught about working with AI.
    </h1>
    <div className="space-y-6 text-lg md:text-xl text-ink/70 font-light leading-relaxed">
      <p>
        What happens when we build AI tools for craft, skill and the human loop? To find out, I
        built a comic studio and made three comics in it.
      </p>
      <p>
        What follows is what making them taught, starting with the three findings most likely to
        be useful in other kinds of work. It is one person&rsquo;s experience in one studio. The
        research behind it, with its limits, is in{' '}
        <a
          href="/findings"
          className="text-ink underline decoration-brand-purple/50 underline-offset-4 hover:decoration-brand-purple"
        >
          the findings
        </a>
        .
      </p>
    </div>

    {/* Three findings */}
    <div className={block}>
      <span className={label}>Three findings</span>
      <h2 className={h2}>What may carry to other kinds of work.</h2>
      <div className="space-y-14">
        {LESSONS.map((f, i) => (
          <div key={f.title}>
            <div className="text-xs font-medium tracking-[0.2em] text-brand-purple mb-4">
              0{i + 1}
            </div>
            <h3 className="text-2xl font-semibold text-ink leading-snug mb-5">{f.title}</h3>
            <div className="space-y-5">
              {f.body.map((p) => (
                <p key={p} className={body}>
                  {p}
                </p>
              ))}
            </div>
            <ul className="mt-6 border border-noir-border divide-y divide-noir-border">
              {f.evidence.map((e) => (
                <li key={e} className="px-5 py-3 text-sm text-ink/60 font-light">
                  {e}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-lg text-brand-yellow font-light italic leading-relaxed">
              {f.ask}
            </p>
            {f.shots?.map((sh) => (
              <Screenshot key={sh.src} shot={sh} className="mt-8" />
            ))}
          </div>
        ))}
      </div>
    </div>

    {/* What kept coming up */}
    <div className={block}>
      <span className={label}>What kept coming up</span>
      <div className="space-y-8">
        {KEPT_COMING_UP.map((k) => (
          <p key={k.title} className={body}>
            <span className="text-ink font-normal">{k.title}</span> {k.body}
          </p>
        ))}
      </div>
    </div>

    {/* Why comics */}
    <div className={block}>
      <span className={label}>Why comics</span>
      <h2 className={h2}>A hard test.</h2>
      <p className={body}>
        Making a comic is abstract, subjective, creative and multi-disciplinary. Story, character,
        image, lettering and layout all have to hold together, and no test can say whether the
        result is good. That makes it a demanding place to learn how people and agents can work
        together.
      </p>
      <div className="mt-10 grid md:grid-cols-3 gap-px bg-noir-border border border-noir-border">
        {[
          {
            title: 'Visible end to end',
            body: 'The artifact is the proof. What you see on the page is every decision, made.',
          },
          {
            title: 'Every craft shows up',
            body: 'Writing, character, visual, layout, dialogue, continuity: all required at once, sustained across hundreds of small choices.',
          },
          {
            title: 'No shortcut to quality',
            body: 'You can’t shortcut that volume. The quality is simply the sum of the choices.',
          },
        ].map((c) => (
          <div key={c.title} className="bg-noir-900 p-6">
            <div className="w-0.5 h-8 bg-brand-purple mb-5" />
            <h3 className="text-lg font-semibold text-ink mb-3">{c.title}</h3>
            <p className="text-sm text-ink/55 leading-relaxed font-light">{c.body}</p>
          </div>
        ))}
      </div>
    </div>

    {/* Designed, and redesigned */}
    <div className={block}>
      <span className={label}>The design</span>
      <h2 className={h2}>The experience had to be designed, and redesigned.</h2>
      <p className={body}>
        A large share of the effort went into how the studio is to work in, for me and for the
        agents. Four changes made the most difference.
      </p>
      <div className="mt-10 space-y-10">
        {DESIGN_CHANGES.map((d) => (
          <div key={d.title} className="border-l-2 border-brand-purple pl-6">
            <h3 className="text-xl font-semibold text-ink mb-3">{d.title}</h3>
            <p className="text-base md:text-lg text-ink/70 font-light leading-relaxed">
              {d.body}
            </p>
            {d.clip && <LoopClip clip={d.clip} className="mt-8 max-w-xl" />}
            {d.essay && (
              <p className="mt-5 text-base text-ink/60 font-light">
                The longer story:{' '}
                <a
                  href={d.essay.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink underline decoration-brand-purple/50 underline-offset-4 hover:decoration-brand-purple"
                >
                  {d.essay.title}
                </a>
              </p>
            )}
            {d.shots?.map((sh) => (
              <Screenshot key={sh.src} shot={sh} className="mt-8" />
            ))}
          </div>
        ))}
      </div>
    </div>

    {/* Four crafts */}
    <div className={block}>
      <span className={label}>Four crafts</span>
      <h2 className={h2}>Four crafts, at once.</h2>
      <p className={body}>
        Scaling took skill in four places at once. None of them looked specific to comics.
      </p>
      <dl className="mt-10 border border-noir-border divide-y divide-noir-border">
        <div className="hidden sm:grid grid-cols-3 gap-6 px-5 py-3 text-xs font-medium uppercase tracking-[0.2em] text-ink/40">
          <span>Craft</span>
          <span className="col-span-2">What it decides</span>
        </div>
        {CRAFTS.map((c) => (
          <div key={c.craft} className="sm:grid grid-cols-3 gap-6 px-5 py-4">
            <dt className="text-base font-semibold text-ink">{c.craft}</dt>
            <dd className="col-span-2 text-base text-ink/70 font-light">{c.decides}</dd>
          </div>
        ))}
      </dl>
    </div>

    {/* Beyond comics */}
    <div className={block}>
      <span className={label}>What I believe carries</span>
      <div className="space-y-6">
        <p className={body}>
          I believe these lessons support taking on the challenges of craft in other fields: work that is creative, that depends on skill,
          judgment and taste, and that has to move from the abstract to the concrete.
        </p>
        <p className={body}>
          The evidence I have for that sits inside this project. Building software and making
          comics called for very different ways of working with agents, and the first finding
          above describes why. The lessons came from digging into the details of the work,
          designing the experience for people and for agents, and keeping the focus on craft.
        </p>
        <p className={body}>
          The studio itself is not tied to AI. Every stage has its editor, and images can be
          uploaded and placed, so it can be used with no AI at all.
        </p>
      </div>
    </div>

    {/* Respond */}
    <div className={block}>
      <span className={label}>Compare notes</span>
      <p className={body}>
        The counts on this page come from seven and a half months of record. The 5,629 exchanges
        with agents were classified by rule; the others are tallies from the studio&rsquo;s own
        database, the code history and the bills. How that was done is on{' '}
        <a
          href="/findings"
          className="text-ink underline decoration-brand-purple/50 underline-offset-4 hover:decoration-brand-purple"
        >
          the findings page
        </a>
        . If you are trying something like this in another kind of work, I would like to hear how
        it holds up:{' '}
        <a
          href="mailto:lee@cilstudio.tech"
          className="text-ink underline decoration-brand-purple/50 underline-offset-4 hover:decoration-brand-purple"
        >
          lee@cilstudio.tech
        </a>
        .
      </p>
      <ThesisSource />
    </div>
  </StandalonePage>
);
