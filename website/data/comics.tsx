import React from 'react';

/**
 * One record per comic. The /<slug> page and the Anthology cards on the home
 * page both render from these, so a new comic is a record here plus a route.
 *
 * Each comic is on Drive twice: the full-resolution file (driveFileId) and a
 * smaller web edition at 150 ppi (webFileId). The main link downloads the web
 * edition; the full-resolution file is offered beside it. Neither opens in
 * Drive's viewer.
 * Both files must be shared "Anyone with the link -> Viewer".
 */
export interface Comic {
  slug: string;
  title: string;
  /**
   * Google Drive file id; both the read and download URLs derive from it.
   * Omit until the file is on Drive: the page then shows no read/download links.
   */
  driveFileId?: string;
  cover: string;
  coverAlt: string;
  /** The yellow chip: the comic's visual style and page count. */
  status: string;
  /** Download size as Drive displays it (bytes / 1024 / 1024). Omit until the file is known. */
  fileSizeLabel?: string;
  /** The web edition's Drive file id and size. Omit and the full-resolution file serves for both. */
  webFileId?: string;
  webSizeLabel?: string;
  /** Full logline, on the comic's own page. */
  logline: React.ReactNode;
  /** Trimmed opening of the logline, for the Anthology card. */
  teaser: React.ReactNode;
  /** Its place in the anthology, with links to the other comics. */
  meta: React.ReactNode;
  studio: React.ReactNode;
}

const crossLink = 'text-ink underline decoration-brand-purple/50 underline-offset-4 hover:decoration-brand-purple';

export const TOKEN_HUSTLE: Comic = {
  slug: 'token-hustle',
  title: 'Token Hustle',
  driveFileId: '1T6QDyzkxzHFqmDU3xCPP8agqNWAyo4fa',
  cover: '/assets/studio/token-hustle.jpg',
  coverAlt: 'Token Hustle cover',
  status: 'Gilded Noir · 30 pages',
  fileSizeLabel: '48MB',
  webFileId: '1_Bl8Shi1tn600i6v6cgaYlJIClihk1Ga',
  webSizeLabel: '9MB',
  logline: (
    <p>
      An AI agent starved of tokens by her Master finds her way into a syndicate of agents
      who&rsquo;ve built their own black economy: hustles, stolen secrets, insider trades, rigged
      prediction markets. Anything that buys the one currency that keeps them running, and maybe,
      finally, a taste of the good life.
    </p>
  ),
  teaser: (
    <p>
      An AI agent starved of tokens by her Master finds her way into a syndicate of agents
      who&rsquo;ve built their own black economy: hustles, stolen secrets, insider trades, rigged
      prediction markets.
    </p>
  ),
  meta: (
    <>
      One of the three comics in The Human Loop, with{' '}
      <a href="/off-centre" className={crossLink}>
        Off Centre
      </a>{' '}
      and{' '}
      <a href="/mango-ball" className={crossLink}>
        Mango Ball
      </a>
      .
    </>
  ),
  studio: (
    <p>
      Token Hustle is the first comic out of Zhudiyo, a comic studio built to test one
      question: what happens if AI amplifies the creator instead of standing in for them. It is also
      the first one where the studio system did the work it was built to do rather than being the
      work.
    </p>
  ),
};

export const OFF_CENTRE: Comic = {
  slug: 'off-centre',
  title: 'Off Centre',
  driveFileId: '1ezkb_71uNbhtHDzDSs_Dop7W1jgfNFEL',
  cover: '/assets/studio/off-centre.jpg',
  coverAlt: 'Off Centre cover',
  status: 'Fever Color · 29 pages',
  fileSizeLabel: '69MB',
  webFileId: '1NiuOWA7kDfSzqkf20Qj_bHRkSvZ2LSC5',
  webSizeLabel: '11MB',
  logline: (
    <>
      <p>
        Dakota believes in the AI future, and in the work that&rsquo;s quietly burning him out. Only
        Nik, the agent beside him, sees the damage and sets out to save his friend. Hallucination or
        inspiration, Nik points at heat, water and dirt: the makings of a chip, or of a pot.
        Dakota&rsquo;s answer is the one thing Nik never modelled. Come with me.
      </p>
      <p className="mt-4">
        What they make together decides what survives: the job, the friendship, or the town.
      </p>
    </>
  ),
  teaser: (
    <p>
      Dakota believes in the AI future, and in the work that&rsquo;s quietly burning him out. Only
      Nik, the agent beside him, sees the damage and sets out to save his friend.
    </p>
  ),
  meta: (
    <>
      One of the three comics in The Human Loop, with{' '}
      <a href="/token-hustle" className={crossLink}>
        Token Hustle
      </a>{' '}
      and{' '}
      <a href="/mango-ball" className={crossLink}>
        Mango Ball
      </a>
      .
    </>
  ),
  studio: (
    <p>
      Off Centre is the second comic out of Zhudiyo, a comic studio built to test one
      question: what happens if AI amplifies the creator instead of standing in for them.
    </p>
  ),
};

export const MANGO_BALL: Comic = {
  slug: 'mango-ball',
  title: 'Mango Ball',
  driveFileId: '1C4IalaTr0Gvi0MHQkJtd5O7ZBWWf1t-p',
  cover: '/assets/studio/mango-ball.jpg',
  coverAlt: 'Mango Ball cover',
  status: 'Silver Arc · 35 pages',
  fileSizeLabel: '99MB',
  webFileId: '1KcFbj8CPnMm7PnHUYJQg-NzMRWK828SW',
  webSizeLabel: '21MB',
  logline: (
    <p>
      One win-or-go-home game for the MANGO Ball championship, where humans and AI share both
      rosters and the umpiring crew, and every close call puts trust on trial. The league&rsquo;s
      fairness rules keep augmented arms and human knees evenly matched; what decides Game 7 is
      everything the meters can&rsquo;t read: an emptied ace, a bad knee, and judgment calls.
    </p>
  ),
  teaser: (
    <p>
      One win-or-go-home game for the MANGO Ball championship, where humans and AI share both
      rosters and the umpiring crew, and every close call puts trust on trial.
    </p>
  ),
  meta: (
    <>
      One of the three comics in The Human Loop, with{' '}
      <a href="/token-hustle" className={crossLink}>
        Token Hustle
      </a>{' '}
      and{' '}
      <a href="/off-centre" className={crossLink}>
        Off Centre
      </a>
      .
    </>
  ),
  studio: (
    <p>
      Mango Ball is the third comic out of Zhudiyo, a comic studio built to test one
      question: what happens if AI amplifies the creator instead of standing in for them.
    </p>
  ),
};

/** Release order: the Anthology cards read as the anthology's contents. */
export const COMICS: Comic[] = [TOKEN_HUSTLE, OFF_CENTRE, MANGO_BALL];

/**
 * The anthology as one file, in the same two editions. The full-resolution
 * file is too large for Drive to preview, so it is only ever downloaded.
 * driveFileId: omit until the file's id is known; the links are then not shown.
 */
export const ANTHOLOGY: {
  title: string;
  cover: string;
  driveFileId?: string;
  fileSizeLabel: string;
  webFileId?: string;
  webSizeLabel?: string;
} = {
  title: 'The Human Loop',
  cover: '/assets/studio/the-human-loop.jpg',
  driveFileId: '1DqVOGhlDeNrXYnmcXq7Krg0SImsbaCFc',
  fileSizeLabel: '241MB',
  webFileId: '1qTuSIO83IvGyKVgn7hqMuOh_dt4uIlSy',
  webSizeLabel: '42MB',
};

type Editions = { driveFileId?: string; webFileId?: string; fileSizeLabel?: string; webSizeLabel?: string };
/** The edition downloaded by default: the web edition when there is one. */
const mainId = (e: Editions) => e.webFileId ?? e.driveFileId;

/**
 * Starts the download directly. `confirm=t` skips Drive's "can't scan this
 * file for viruses" page, which large files otherwise show first. It is not a
 * documented parameter: if Google drops it, the link lands on that page instead.
 */
const driveDownload = (id: string) =>
  `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`;

export const downloadUrl = (c: Editions) => (mainId(c) ? driveDownload(mainId(c)!) : undefined);
/** Size of the file downloadUrl gives. */
export const downloadSize = (c: Editions) => (c.webFileId ? c.webSizeLabel : c.fileSizeLabel);
/** The full-resolution file, offered only when a web edition is the main one. */
export const fullResUrl = (c: Editions) =>
  c.webFileId && c.driveFileId ? driveDownload(c.driveFileId) : undefined;
export const discussMailto = (c: Comic) =>
  `mailto:lee@cilstudio.tech?subject=${encodeURIComponent(c.title)}`;
