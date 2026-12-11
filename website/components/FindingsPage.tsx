import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  ConductorAndArchitect,
  HumanLoopFramings,
  Screenshot,
  StandalonePage,
  ThesisSource,
  WORKSPACE_SHOT,
  block,
  body,
  h2,
  label,
  shot,
} from './pageParts';

/**
 * Standalone /findings page: what the M.A. thesis asked and what it found.
 * Rendered by index.tsx when the path is /findings.
 *
 * The copy is drawn from the thesis itself (introduction, chapters 2 and 5 to
 * 8), kept close to its wording. Change a claim or a number here only when the
 * thesis says so. The lessons that are not about comics are on /beyond-comics.
 */

const strong = 'text-ink font-normal';

/** The thesis's three claims. */
export const CLAIMS: { title: string }[] = [
  { title: 'The work scaled by moving orchestration out of my head and into a built structure' },
  { title: 'Designing the studio did not hand the making to the agents' },
  { title: 'The comics carry research by putting the story first' },
];

const CRAFTS: { craft: string; decides: string }[] = [
  {
    craft: 'Comics',
    decides: 'What a story can carry, its beats, characters and places, and how it looks on the page',
  },
  {
    craft: 'Studio',
    decides: 'Who does what, in which order, with which flows and editors',
  },
  {
    craft: 'Software',
    decides: 'How those decisions are made to hold in code and data',
  },
  {
    craft: 'Amplifying',
    decides: 'Which parts of the work the tools reach, through what, and under what bounds',
  },
];

const PAGE_LAYOUT_SHOT = shot(
  'page-layout',
  'The page layout editor with a page of Mango Ball and the script beside it',
  'The page layout editor, with a page of Mango Ball and its script alongside. The script gives each panel a shot; the page gives it its shape.',
);

const LIMITS: string[] = [
  'This is practice-led research by one practitioner. Its findings are transferable, not generalizable: the description is detailed enough for a reader to judge what carries to their own setting, but it proves nothing about anyone else\u2019s.',
  'I designed the studio, used it, and wrote the rules for classifying my own record. The safeguard has been to rest each finding on what the record shows was done.',
  'The record cannot make the comparison a skeptic wants: the same stories made another way. On that count, whether the agents amplified the craft or only accelerated the making stays open.',
  'The record has a gap. The coding agents\u2019 logs for about twenty-six working days between 21 June and 28 July did not survive; those weeks rest on the journal, the studio\u2019s own record and the code history.',
  'The anthology has been read outside the project only informally. No reader study stands behind the comics.',
  'Whether a studio of this kind replaces collaborators or admits them is unanswered. The studio had one user, and no one else was part of the work.',
];

export const FindingsPage: React.FC = () => (
  <StandalonePage title="Findings">
    {/* Opening */}
    <span className={label}>Findings</span>
    <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05] text-ink mb-6">
      The same models can industrialize making or return it to craft.
    </h1>
    <p className="text-xl md:text-2xl text-ink font-light italic leading-snug mb-8">
      The difference is designed, in the tools and in each choice inside them.
    </p>
    <div className="space-y-6 text-lg md:text-xl text-ink/70 font-light leading-relaxed">
      <p>
        I built a comic studio, Zhudiyo, made three comics in it (Token Hustle, Off Centre, Mango
        Ball) and gathered them in an anthology, The Human Loop. The making is the inquiry, and the
        record of the making is the evidence.
      </p>
      <p>
        The studio exists to help a person create, and to bring craft to the work. Each of its six
        stages holds a piece of work a person can do by hand, with AI, or by handing it over, and
        the judgment of where to craft and where to take help stays with the maker.
      </p>
    </div>

    {/* The human loop */}
    <div className={block}>
      <span className={label}>The title</span>
      <h2 className={h2}>The person is not admitted to the loop. The person is the loop.</h2>
      <div className="space-y-6 mb-10">
        <p className={body}>
          The title reframes &ldquo;human in the loop&rdquo;, a phrase from automation in which a
          person is kept inside a machine&rsquo;s process to check or approve its steps. The phrase
          is right for a process and wrong for a craft.
        </p>
        <p className={body}>
          People have long created with others and with whatever tools they had in a loop of their
          own: make, look, judge, adjust. The title is a call to reclaim that loop rather than seek
          permission to be added back into a machine&rsquo;s.
        </p>
      </div>
      <HumanLoopFramings />
    </div>

    {/* Craft */}
    <div className={block}>
      <span className={label}>Craft</span>
      <h2 className={h2}>Craft is a manner of making, not a kind of object.</h2>
      <div className="space-y-6">
        <p className={body}>
          Workmanship is how a result comes to be, and David Pye divides it in two. In the
          workmanship of risk, the quality of the result is not predetermined, but depends on the
          judgment, dexterity and care the maker exercises as the work goes. In the workmanship of
          certainty, found in quantity production and in its pure state in full automation, the
          quality of the result is exactly predetermined before a single thing is made.
        </p>
        <p className={body}>
          Craft, here, is the workmanship of risk seen from the maker&rsquo;s side: the skill,
          judgment, taste and experience the result depends on when it is not fixed in advance,
          together with what Richard Sennett calls the desire to do a job well for its own sake. Any
          material allows it, code and narrative among them.
        </p>
        <p className={body}>
          Creativity joins it there. What the workmanship of certainty makes can be excellent, but
          whatever is new in it was decided earlier. Creation, in Amabile&rsquo;s sense, lives in the
          risk, not as a cost creative work tolerates, but as where it happens.
        </p>
        <p className="text-xl md:text-2xl text-ink font-light leading-relaxed">
          A studio of agents could be built for either kind of workmanship, risk or certainty, and
          which one it serves is a design decision of its own.
        </p>
      </div>
    </div>

    {/* The question */}
    <div className={block}>
      <span className={label}>The question</span>
      <h2 className={h2}>Scaling creative work with AI is not the same as automating it.</h2>
      <div className="space-y-6">
        <p className={body}>
          Automation fixes the result before the making; craft keeps it open to a person&rsquo;s
          judgment and taste as the work goes. So the thesis asks one thing: did making with AI
          scale the work and keep the workmanship of risk, or did it only automate?
        </p>
        <p className={body}>
          It asks it across four crafts, each a place where a maker decides a result not yet fixed.
        </p>
      </div>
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
      <p className={`${body} mt-8`}>
        Software builds the studio, the studio serves the comics, and amplifying runs through all
        three. Agency is who decides at each step; amplifying is how far a decision reaches.
      </p>
    </div>

    {/* A studio, not a generator */}
    <div className={block}>
      <span className={label}>The studio</span>
      <h2 className={h2}>A comic studio, not a comic generator.</h2>
      <div className="space-y-6">
        <p className={body}>
          A generator takes a prompt and returns a comic, collapsing beats, characters, look and
          lettering into one input. What comes back is the likeliest comic for the line, not the one
          the maker had in mind. A generator does not ask its user for craftsmanship, because the
          craftsmanship happened before the user arrived.
        </p>
        <p className={body}>
          Zhudiyo keeps the dimensions a generator flattens. At every stage a maker can work by
          hand, have the agents do the work and review it, or work with the agents. And the studio
          can be used with no AI at all: every stage has its editor, and images can be uploaded and
          placed.
        </p>
      </div>
      <Screenshot shot={WORKSPACE_SHOT} className="mt-10" />
    </div>

    {/* Method */}
    <div className={block} id="method">
      <span className={label}>How this was studied</span>
      <h2 className={h2}>The record is the evidence.</h2>
      <div className="space-y-6">
        <p className={body}>
          This is practice-led action research. I built the studio and made the anthology, kept a
          record as I worked, reflected, and changed course, from 31 January to
          19 September 2026.
        </p>
        <p className={body}>
          The record is my own words written at the time (a journal, my turns to the coding agents
          and to the studio&rsquo;s agents, my specifications) and the trace of what happened (the
          studio&rsquo;s database, the code and its history). Text written by agents is used only to
          date and corroborate; it never carries a finding alone.
        </p>
        <p className={body}>Four methods were used together:</p>
      </div>
      <dl className="mt-8 border border-noir-border divide-y divide-noir-border">
        {[
          [
            'Reflective journal',
            'Entries typed after sessions: the reasons, costs and feelings behind what the record shows was done.',
          ],
          [
            'A scorecard for the comics',
            'Each comic judged as a comic, and each of its 47 printed research sources judged for fidelity. An AI reader rated every page; I rated each comic and the pages it flagged.',
          ],
          [
            'Classifying who led',
            'Each exchange with an agent classified by who led it and which craft it advanced. The record of exchanges runs from 2 February to 18 September, inside the study’s dates, and holds 5,945 exchanges, of which 5,629 are counted. Separately, my own turns were classified by what each one did: 4,459 classified, of which 4,312 are analyzed.',
          ],
          [
            'Thematic analysis',
            'Patterns across the practice, named from memory and then tested against the dated record in my own words.',
          ],
        ].map(([t, d]) => (
          <div key={t} className="sm:grid grid-cols-3 gap-6 px-5 py-4">
            <dt className="text-base font-semibold text-ink">{t}</dt>
            <dd className="col-span-2 text-base text-ink/70 font-light">{d}</dd>
          </div>
        ))}
      </dl>
      <div className="space-y-6 mt-8">
        <p className={body}>
          I worked with AI to analyze the record. AI analysts classified each exchange under
          written rules, and the rules were settled by my rulings on cases from this record. As a
          check, a second AI team classified a sample of 602 exchanges independently. The two
          teams agreed on each label in 87% to 97% of cases, and I ruled on every disagreement.
          No second person reviewed the labels. Work I did alone, such as laying out a page, is not an exchange and
          sits outside those counts; where the record holds it, it is counted separately.
        </p>
      </div>
    </div>

    {/* What the thesis found */}
    <div className={block}>
      <span className={label}>What the thesis found</span>
      <h2 className={h2}>Three claims, one for each question.</h2>
      <p className={`${body} mb-14`}>
        The thesis asks three questions: how the work can scale while a person keeps agency over
        it, how the maker&rsquo;s role changes as agents take on the orchestration, and how a
        comic can make abstract ideas about AI concrete enough to debate.
      </p>

      <div className="space-y-16">
        {/* Claim 1 */}
        <div>
          <div className="text-xs font-medium tracking-[0.2em] text-brand-purple mb-4">01</div>
          <h3 className="text-2xl font-semibold text-ink leading-snug mb-5">{CLAIMS[0].title}</h3>
          <div className="space-y-5">
            <p className={body}>
              In 2025 I was the router, and the only memory between tools that did not know each
              other. In the studio, the state of the work is held once in a shared data model;
              deterministic code does what needs no model, such as linking a script line to its
              panel or carrying a renamed character everywhere; and six stages are worked by agents
              in harnesses and by me in editors.
            </p>
            <p className={body}>
              The choices that fix a comic stayed with my hand: the frame of each step, the beats,
              the image chosen and placed, the line rewritten on the page. I decided every move
              between stages.
            </p>
            <p className={body}>
              <span className={strong}>The structure was found, not given.</span> It took four
              attempts, from February to July, to hold the work in one schema, and it took a story
              map between the brief and the script before the stories stopped drifting.
            </p>
          </div>
        </div>

        {/* Claim 2 */}
        <div>
          <div className="text-xs font-medium tracking-[0.2em] text-brand-purple mb-4">02</div>
          <h3 className="text-2xl font-semibold text-ink leading-snug mb-5">{CLAIMS[1].title}</h3>
          <p className={body}>
            The shift from routing by hand to designing the studio did not turn me into a manager
            alone. It moved my work from routing to building the harnesses the agents work in and
            the editors I work in.
          </p>
          <ConductorAndArchitect />
          <div className="space-y-5">
            <p className={body}>
              An agent did the work in 5,014 of the 5,629 counted exchanges, nine in ten. Direction
              stayed mine: of the exchanges that set direction, I led alone in 70%, we shared the
              lead in 23%, and an agent led alone in 8% (rounded). An agent is
              counted as leading only where I took up what it proposed. This is what Shneiderman calls high
              automation with high human control, both at once.
            </p>
            <p className={body}>
              The agents pushed back on content inside the frame. They did not question the size of
              the frame itself, carry what later work taught earlier work, or judge good. I did
              each.
            </p>
          </div>
        </div>

        {/* Claim 3 */}
        <div>
          <div className="text-xs font-medium tracking-[0.2em] text-brand-purple mb-4">03</div>
          <h3 className="text-2xl font-semibold text-ink leading-snug mb-5">{CLAIMS[2].title}</h3>
          <div className="space-y-5">
            <p className={body}>
              Each comic is made to be something a researcher and a reader can hold at once: a
              possible future, concrete enough to be felt and argued over.
            </p>
            <p className={body}>
              <span className={strong}>The story came first and stayed first.</span> Each comic had
              its premise before any paper entered its research feed, and the research was brought
              to the story, not the story to the research. A reader meets each idea as a stake in a
              scene: a data centre&rsquo;s water as a town&rsquo;s thirst, a token budget as an
              agent&rsquo;s hunger, a fairness rule as a pitcher&rsquo;s spent budget.
            </p>
            <p className={body}>
              Agents could ground a scene in a paper. Mapping the idea into the story stayed with
              me.
            </p>
          </div>
          <ul className="mt-6 border border-noir-border divide-y divide-noir-border">
            <li className="px-5 py-3 text-sm text-ink/60 font-light">
              47 printed sources: on my ruling none is distorted, and 42 are simplified
            </li>
            <li className="px-5 py-3 text-sm text-ink/60 font-light">
              29 are carried on the page as a stake in a scene
            </li>
            <li className="px-5 py-3 text-sm text-ink/60 font-light">
              18 reach a reader only through a cue in the story and the pointer in the back matter
            </li>
          </ul>
          <p className="mt-6 text-lg text-brand-yellow font-light italic leading-relaxed">
            Whether a public reads them as debatable is untested.
          </p>
        </div>
      </div>
    </div>

    {/* Made of choices */}
    <div className={block}>
      <span className={label}>On the page</span>
      <h2 className={h2}>The model made the pictures; the comic was made of choices.</h2>
      <div className="space-y-6">
        <p className={body}>
          The script captures the story&rsquo;s words and the storyboard its panels, but every page
          took shape from my decisions. I chose how many panels a page would hold and in what grid.
          I chose which of the generated images to place in each panel, and how to crop it so that
          the panel shows the beat rather than the picture the model returned. I set where each
          balloon and narrator box sits and what it says.
        </p>
        <p className={body}>
          Those decisions changed the story more than once. The images that never reached a page
          are the waste the workmanship of risk brings, and the record of a selection no agent was
          asked about.
        </p>
      </div>
      <ul className="mt-8 border border-noir-border divide-y divide-noir-border">
        <li className="px-5 py-3 text-sm text-ink/60 font-light">
          1,217 images generated in the studio; 208 reached a page
        </li>
        <li className="px-5 py-3 text-sm text-ink/60 font-light">
          261 panels placed, every one by hand, from 217 distinct images: those 208 and 9 uploaded.
          Some are placed more than once, to hold continuity or to pace a beat
        </li>
        <li className="px-5 py-3 text-sm text-ink/60 font-light">
          In 61 panels the printed lettering departs from the script; 21 more carry lines the
          script never had
        </li>
      </ul>
      <Screenshot shot={PAGE_LAYOUT_SHOT} className="mt-10" />
    </div>

    {/* Limits */}
    <div className={block}>
      <span className={label}>Limits</span>
      <h2 className={h2}>What this does not show.</h2>
      <ul className="space-y-5">
        {LIMITS.map((l) => (
          <li key={l} className="flex items-baseline gap-5">
            <span className="text-brand-purple text-xl font-light leading-none select-none">
              &mdash;
            </span>
            <p className={body}>{l}</p>
          </li>
        ))}
      </ul>
      <p className={`${body} mt-8`}>
        What would test these findings is a second practitioner, human readers, an independent
        human reviewer of the analysis, and time.
      </p>
    </div>

    {/* Close */}
    <div className={block}>
      <span className={label}>What, then, is craft in a world of AI?</span>
      <div className="space-y-6">
        <p className={body}>
          The tools of this study can industrialize making, the same output each time at a falling
          price; used as a studio, they can also return making to craft. The thesis does not settle
          which way the world is going. It shows that the choice is made in the design of the tools
          and in each choice inside them.
        </p>
        <p className={body}>
          The right place for a person in the work changed with skill, cost, energy, the goal, the
          work done so far, and sometimes with nothing more than a bad day. A studio that fixed
          those answers once would have stopped practising craft and begun automating it.
        </p>
      </div>
      <blockquote className="mt-10 text-xl md:text-2xl text-ink font-light italic leading-relaxed">
        &ldquo;The loop was human because the work was made that way, and because that is what the
        work is about.&rdquo;
      </blockquote>

      <a
        href="/beyond-comics"
        className="mt-12 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.18em] text-brand-purple hover:text-ink transition-colors"
      >
        Beyond comics: what this taught about working with AI
        <ArrowUpRight className="w-4 h-4" />
      </a>
      <ThesisSource />

      <div className="mt-10 pt-8 border-t border-noir-border">
        <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-ink/40 mb-4">
          Works named on this page
        </h3>
        <ul className="space-y-2 text-sm text-ink/50 font-light leading-relaxed">
          <li>
            Amabile, T. M. (1983). <em>The Social Psychology of Creativity</em>. Springer-Verlag.
          </li>
          <li>
            Pye, D. (1995). <em>The Nature and Art of Workmanship</em> (Rev. ed.). Herbert Press.
            (Original work published 1968.)
          </li>
          <li>
            Sennett, R. (2008). <em>The Craftsman</em>. Yale University Press.
          </li>
          <li>
            Shneiderman, B. (2022). <em>Human-Centered AI</em>. Oxford University Press. (High
            automation and high human control as two axes.)
          </li>
        </ul>
        <p className="mt-6 text-sm text-ink/50 font-light leading-relaxed">
          The thesis carries the full reference list and the related work in human-AI co-creation.
          For questions, or to read it before it is public:{' '}
          <a
            href="mailto:lee@cilstudio.tech"
            className="text-ink underline decoration-brand-purple/50 underline-offset-4 hover:decoration-brand-purple"
          >
            lee@cilstudio.tech
          </a>
          .
        </p>
      </div>
    </div>
  </StandalonePage>
);
