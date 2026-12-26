/*
 * Catalog rules (the "curate" half of the content model).
 *
 * `make fetch` snapshots every non-fork repo into src/data/projects-cache.json.
 * A repo appears on the site only once you give it a category here, keyed by
 * repo name. No entry (or no category) => the repo stays hidden. Onboarding a
 * project = add one line below (usually via `make curate`); everything else
 * (description, live URL, tech, dates, stars, icon, release, AI detection) comes
 * from the cache automatically.
 *
 * Optional overrides per project:
 *  - subtitle:  bilingual { fr, en }; defaults to the GitHub description (both langs)
 *  - title:     defaults to the prettified repo name
 *  - live:      defaults to the GitHub "homepage" field
 *  - npm:       npm package name -> adds an npm link
 *  - download:  release-page URL; defaults to an auto-detected release with assets
 *  - favicon:   automatic (live favicon, else repo app icon); URL to override, false to hide
 *  - tech:      defaults to the repo's top GitHub languages
 *  - ai:        auto-detected from AGENTS.md/CLAUDE.md or a .claude dir; true/false to force
 *  - thumbnail: "/thumbnails/<repo>.png" (put the image in public/thumbnails/) or a URL
 *  - wip:       true to flag the project as work in progress (WIP badge)
 *  - openMinded: délires only, true to blur the card behind the "open-minded" switch
 */

export const CATEGORIES = ['jeux', 'outils', 'delires', 'marmelab'] as const;
export type Category = (typeof CATEGORIES)[number];

export type LocalizedText = { fr: string; en: string };

export interface ProjectOverride {
  /** Required to show the project. Without it, the discovered repo stays hidden. */
  category: Category;
  title?: string;
  subtitle?: LocalizedText;
  live?: string;
  npm?: string;
  download?: string | false;
  favicon?: boolean | string;
  tech?: string[];
  ai?: boolean | string;
  thumbnail?: string;
  /** Mark the project as work in progress (shows a WIP badge). */
  wip?: boolean;
  /** Délires only: blur the card behind its own "open-minded" switch. */
  openMinded?: boolean;
}

/** Keyed by repo name. Add a repo here (with a category) to put it on the page. */
export const projects: Record<string, ProjectOverride> = {
  yavadeus: { category: 'outils' },
  deduplicateur: { category: 'outils' },
  legoroscope: { category: 'outils' },
  ptitjeux: { category: 'jeux' },
  'universal-picross': { category: 'jeux' },
  'marmelab-en-voyage': { category: 'marmelab' },
  veilleur: { category: 'outils' },
  'glaude.ai': { category: 'delires', openMinded: false },
  'tripote-visor': { category: 'delires', openMinded: true },
  'horloge-passe-partout': { category: 'delires', openMinded: false },
  'fast-emoji': { category: 'outils' },
  'calendar-solver': { category: 'jeux' },
  'bingo-builder': { category: 'jeux', wip: true },
  'cobol-playground': { category: 'marmelab' },
  'photo-duel': { category: 'delires', openMinded: false },
  'mai-rmelab-2025': { category: 'marmelab' },
  grammarlai: { category: 'outils', wip: true },
  'combien-mieux-que-un': { category: 'delires', openMinded: false },
  'secret-project': {
    category: 'delires',
    openMinded: false,
    thumbnail: '/thumbnails/secret-project.webp',
  },
  'marme-ten': { category: 'marmelab' },
  'mai-rmelab': { category: 'marmelab' },
  'are-you-vulcain': { category: 'delires', openMinded: false },
  plokering: { category: 'outils' },
  lostpass: { category: 'delires', openMinded: false },
  'the-game': { category: 'jeux' },
  'retro-admin': { category: 'marmelab' },
  estcequonmetenprodaujourdhui: { category: 'delires', openMinded: false },
  'balkanoche-prison-calculator': { category: 'delires', openMinded: false },
  'traducteur-lorrain': { category: 'marmelab' },
  lorrainjs: { category: 'marmelab' },
  'jaune-attend': { category: 'delires', openMinded: false },
  'logo-marmelab': { category: 'marmelab' },
  boardgameslist: { category: 'outils' },
  Marmemap: { category: 'marmelab' },
  RedMonkDynamic: { category: 'outils' },
  'mix-my-names': { category: 'delires', openMinded: false },
  anagramist: { category: 'delires', openMinded: false },
  'big-bang-clicker': { category: 'jeux' },
  'final-code': {
    category: 'outils',
    subtitle: { fr: 'Construire un code à partir de mots-clés', en: 'Build a code from keywords' },
  },
  'traceur-texteur': { category: 'outils' },
  'traceur-compteur': {
    category: 'outils',
    subtitle: {
      fr: "Un outil pour créer des jeux de points à relier à partir de n'importe quel dessin",
      en: 'A tool for building dot-to-dot games from any drawing',
    },
  },
  'atre-soundboard': {
    category: 'delires',
    openMinded: false,
    subtitle: {
      fr: 'Juste une soundboard pour les initiés',
      en: 'Just a soundboard for those in the know',
    },
  },
  'jeu-anniversaire': { category: 'delires', openMinded: false },
  'fantom-text': { category: 'outils' },
  'hide-words': { category: 'outils' },
  'pom-poche': { category: 'delires', openMinded: true },
  'texte-en-voix': { category: 'outils' },
  'murdoku-saver-extention': { category: 'outils' },
  rubiksolver: { category: 'outils' },
  fridgetothefuture: { category: 'delires' },
  marmurdoku: { category: 'marmelab' },
  allinmorse: { category: 'outils' },
  pokelist: { category: 'outils' },
  tupreferedineravecqui: { category: 'delires' },
  // CLI_INSERT_PROJECTS (do not remove) -- `make curate` appends entries here
};

/**
 * Repos explicitly set aside: not shown, and skipped by the curation CLI so it
 * never asks about them again. Use for throwaway/private repos.
 */
export const ignored: string[] = [
  'marmelab-games',
  'marmenews',
  'vitecrats',
  'juin-rmelab',
  'nounounimo',
  'mlogistic',
  // CLI_INSERT_IGNORED (do not remove)
];
