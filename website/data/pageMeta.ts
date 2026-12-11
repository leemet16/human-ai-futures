/**
 * What each page shows when its link is shared (LinkedIn, Slack, search):
 * title, description and image. Sharing services do not run the site's
 * JavaScript, so the build writes a copy of index.html per route with these
 * values in its <head> (see pagePreviews in vite.config.ts). The home page's
 * values are also written into index.html itself.
 *
 * Adding a page: add its route here, and a rewrite for it in vercel.json.
 * Images are 1200x630, in public/assets/og.
 */
export const SITE_URL = 'https://www.cilstudio.tech';

export interface PageMeta {
  /** Route without the leading slash; '' is the home page. */
  route: string;
  /** Browser tab title. */
  title: string;
  /** Headline of the link preview. */
  shareTitle: string;
  description: string;
  /** File name in public/assets/og. */
  image: string;
}

export const PAGES: PageMeta[] = [
  {
    route: '',
    title: 'Zhudiyo — A comic studio that amplifies craft, not output',
    shareTitle: 'Zhudiyo: a comic studio that amplifies craft, not output',
    description:
      'Zhudiyo, from CIL Studio. A comic studio built to help a person create, and to bring craft to the work. Its first anthology, The Human Loop: three comics about the futures AI is building.',
    image: 'home.jpg',
  },
  {
    route: 'findings',
    title: 'Findings · Zhudiyo',
    shareTitle: 'The same models can industrialize making or return it to craft',
    description:
      'What building a comic studio and making three comics in it showed: how the work scaled, what stayed with the maker, and what is still untested. From the M.A. thesis behind The Human Loop.',
    image: 'findings.jpg',
  },
  {
    route: 'beyond-comics',
    title: 'Beyond comics · Zhudiyo',
    shareTitle: 'What making comics taught about working with AI',
    description:
      'Three findings that may carry to other kinds of work: how much to hand over to agents, where review actually works, and when to build once instead of running agents every time.',
    image: 'beyond-comics.jpg',
  },
  {
    route: 'humancode',
    title: 'Humancode · Zhudiyo',
    shareTitle: 'Humancode: the preface to The Human Loop',
    description:
      'What the anthology is for: the commitment to keep humans at the center of the making, and of the story.',
    image: 'humancode.jpg',
  },
  {
    route: 'token-hustle',
    title: 'Token Hustle · Zhudiyo',
    shareTitle: 'Token Hustle, a comic from The Human Loop',
    description:
      'An AI agent starved of tokens by her Master finds her way into a syndicate of agents who’ve built their own black economy: hustles, stolen secrets, insider trades, rigged prediction markets.',
    image: 'token-hustle.jpg',
  },
  {
    route: 'off-centre',
    title: 'Off Centre · Zhudiyo',
    shareTitle: 'Off Centre, a comic from The Human Loop',
    description:
      'Dakota believes in the AI future, and in the work that’s quietly burning him out. Only Nik, the agent beside him, sees the damage and sets out to save his friend.',
    image: 'off-centre.jpg',
  },
  {
    route: 'mango-ball',
    title: 'Mango Ball · Zhudiyo',
    shareTitle: 'Mango Ball, a comic from The Human Loop',
    description:
      'One win-or-go-home game for the MANGO Ball championship, where humans and AI share both rosters and the umpiring crew, and every close call puts trust on trial.',
    image: 'mango-ball.jpg',
  },
];
