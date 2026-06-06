export const MEMORY_STORAGE_KEY = "echoframe.memories.v1";

export type DirectorId =
  | "life-documentary"
  | "studio-ghibli"
  | "wong-kar-wai"
  | "parallel-universe"
  | "future-self"
  | "comedy"
  | "black-mirror"
  | "coming-of-age"
  | "anime-hero";

export type PanelRole =
  | "reality-1"
  | "reality-2"
  | "reinterpretation"
  | "payoff";

export type CreateStage = "upload" | "reading" | "director" | "comic";

export type DirectorMode = {
  id: DirectorId;
  name: string;
  tone: string;
  visualLanguage: string;
  endingStyle: string;
  accent: string;
  posterGradient: string;
  panelPalettes: string[];
  speechStyle: string[];
};

export type MemoryDraft = {
  title: string;
  summary: string;
  mood: string;
  keyDetail: string;
  timeFeeling: string;
  sourcePhotoCount: number;
};

export type ComicPanel = {
  role: PanelRole;
  label: string;
  caption: string;
  speech: string;
  palette: string;
};

export type Memory = MemoryDraft & {
  id: string;
  createdAt: string;
  director: DirectorMode;
  photos: string[];
  panels: ComicPanel[];
};

export const directorModes: DirectorMode[] = [
  {
    id: "life-documentary",
    name: "Life Documentary",
    tone: "Observant, intimate, truthful",
    visualLanguage: "Handheld daylight, natural pauses, small human gestures",
    endingStyle: "Honest ending",
    accent: "#7c6f64",
    posterGradient: "linear-gradient(135deg, #292524 0%, #78716c 56%, #e7e5e4 100%)",
    panelPalettes: [
      "from-stone-900 via-stone-600 to-stone-200",
      "from-neutral-800 via-stone-500 to-amber-100",
      "from-zinc-800 via-stone-400 to-white",
      "from-stone-950 via-stone-700 to-stone-100",
    ],
    speechStyle: ["Stay with this.", "It was smaller than it felt.", "No music yet.", "That was the scene."],
  },
  {
    id: "studio-ghibli",
    name: "Studio Ghibli",
    tone: "Gentle, wondrous, restorative",
    visualLanguage: "Soft skies, warm rooms, wind, food, nature noticing back",
    endingStyle: "A quiet magical return",
    accent: "#6f8f72",
    posterGradient: "linear-gradient(135deg, #3f6212 0%, #a3b18a 50%, #fef3c7 100%)",
    panelPalettes: [
      "from-lime-900 via-emerald-500 to-amber-100",
      "from-teal-800 via-sky-200 to-yellow-100",
      "from-emerald-700 via-lime-300 to-orange-100",
      "from-stone-800 via-green-300 to-amber-50",
    ],
    speechStyle: ["The air is awake.", "Even the street is listening.", "Follow the small wind.", "You can come home now."],
  },
  {
    id: "wong-kar-wai",
    name: "Wong Kar Wai",
    tone: "Romantic, saturated, unresolved",
    visualLanguage: "Reflections, late streets, close frames, glances that linger",
    endingStyle: "A beautiful almost",
    accent: "#9f1239",
    posterGradient: "linear-gradient(135deg, #111827 0%, #7f1d1d 54%, #f59e0b 100%)",
    panelPalettes: [
      "from-slate-950 via-red-900 to-amber-300",
      "from-zinc-900 via-fuchsia-900 to-orange-200",
      "from-red-950 via-rose-700 to-yellow-200",
      "from-black via-red-900 to-stone-200",
    ],
    speechStyle: ["Say it before the light changes.", "We were early and late.", "The reflection knew first.", "Keep the almost."],
  },
  {
    id: "parallel-universe",
    name: "Parallel Universe",
    tone: "Surreal, curious, expansive",
    visualLanguage: "Split realities, doubled frames, impossible coincidences",
    endingStyle: "A door left open",
    accent: "#0f766e",
    posterGradient: "linear-gradient(135deg, #0f172a 0%, #0f766e 50%, #f5f5f4 100%)",
    panelPalettes: [
      "from-slate-950 via-cyan-800 to-stone-100",
      "from-indigo-950 via-teal-500 to-white",
      "from-violet-950 via-cyan-500 to-amber-100",
      "from-stone-950 via-teal-700 to-lime-100",
    ],
    speechStyle: ["This happened twice.", "Another you turned left.", "The room has a twin.", "Both endings are true."],
  },
  {
    id: "future-self",
    name: "Future Self",
    tone: "Wise, tender, reflective",
    visualLanguage: "Letters from later, softened focus, proof life kept blooming",
    endingStyle: "A message from later",
    accent: "#b45309",
    posterGradient: "linear-gradient(135deg, #3f3f46 0%, #b45309 50%, #fffbeb 100%)",
    panelPalettes: [
      "from-zinc-900 via-amber-700 to-stone-100",
      "from-stone-800 via-yellow-600 to-orange-100",
      "from-neutral-900 via-amber-500 to-white",
      "from-stone-950 via-yellow-700 to-amber-50",
    ],
    speechStyle: ["You will miss this version.", "I promise you noticed.", "Write it down.", "You were already becoming."],
  },
  {
    id: "comedy",
    name: "Comedy",
    tone: "Bright, human, lightly chaotic",
    visualLanguage: "Reaction shots, timing, tiny reversals, affectionate punchlines",
    endingStyle: "A warm punchline",
    accent: "#ca8a04",
    posterGradient: "linear-gradient(135deg, #78350f 0%, #facc15 50%, #fafaf9 100%)",
    panelPalettes: [
      "from-amber-800 via-yellow-400 to-stone-50",
      "from-orange-700 via-amber-300 to-white",
      "from-stone-900 via-yellow-500 to-orange-100",
      "from-neutral-900 via-amber-500 to-stone-100",
    ],
    speechStyle: ["This is fine.", "Nobody saw that, probably.", "Hold for reaction.", "Cut before we explain."],
  },
  {
    id: "black-mirror",
    name: "Black Mirror",
    tone: "Sleek, uneasy, speculative",
    visualLanguage: "Screens, memory loops, glass reflections, polished discomfort",
    endingStyle: "A quiet chill",
    accent: "#334155",
    posterGradient: "linear-gradient(135deg, #020617 0%, #334155 55%, #e2e8f0 100%)",
    panelPalettes: [
      "from-slate-950 via-slate-700 to-cyan-100",
      "from-black via-slate-600 to-white",
      "from-slate-950 via-cyan-900 to-slate-100",
      "from-black via-zinc-700 to-blue-100",
    ],
    speechStyle: ["Consent to remember?", "The archive is learning.", "Enhance the feeling.", "Who saved whom?"],
  },
  {
    id: "coming-of-age",
    name: "Coming Of Age",
    tone: "Restless, luminous, sincere",
    visualLanguage: "Motion blur, first thresholds, open roads, honest faces",
    endingStyle: "A small threshold crossed",
    accent: "#be123c",
    posterGradient: "linear-gradient(135deg, #1f2937 0%, #be123c 48%, #fed7aa 100%)",
    panelPalettes: [
      "from-gray-900 via-rose-600 to-orange-100",
      "from-slate-800 via-pink-400 to-yellow-100",
      "from-stone-900 via-red-400 to-amber-100",
      "from-zinc-950 via-rose-500 to-stone-50",
    ],
    speechStyle: ["This is the before.", "Run even if it's close.", "Don't look cool.", "We crossed it."],
  },
  {
    id: "anime-hero",
    name: "Anime Hero",
    tone: "Dramatic, kinetic, triumphant",
    visualLanguage: "Speed lines, inner resolve, everyday quest energy",
    endingStyle: "Earned victory",
    accent: "#dc2626",
    posterGradient: "linear-gradient(135deg, #111827 0%, #dc2626 50%, #fef08a 100%)",
    panelPalettes: [
      "from-slate-950 via-red-700 to-yellow-200",
      "from-zinc-900 via-orange-500 to-white",
      "from-red-950 via-yellow-500 to-stone-50",
      "from-black via-red-600 to-amber-100",
    ],
    speechStyle: ["This is my ordinary arc.", "Focus the frame.", "Final memory technique.", "I carried it forward."],
  },
];

export const defaultDirector = directorModes[0];

const draftSeeds = [
  {
    title: "A Small Weather System",
    summary:
      "The photos gather around a quiet shift: light changed, someone paused, and the day briefly felt directed.",
    mood: "Soft Voltage",
    keyDetail: "a reflected stripe of afternoon light",
    timeFeeling: "late afternoon becoming evening",
  },
  {
    title: "The Ordinary Scene That Stayed",
    summary:
      "A familiar moment becomes cinematic through casual motion, warm edges, and one detail that refuses to disappear.",
    mood: "Bittersweet",
    keyDetail: "hands mid-gesture before anyone posed",
    timeFeeling: "the unhurried middle of the day",
  },
  {
    title: "Proof of a Golden Hour",
    summary:
      "The images suggest closeness without performance: a small archive of color, appetite, movement, and being there.",
    mood: "Sunlit",
    keyDetail: "a bright object sitting slightly off-center",
    timeFeeling: "golden hour with a little noise",
  },
  {
    title: "Four Minutes Before Everything Changed",
    summary:
      "There is a before-and-after feeling here, even if nothing dramatic happened. The memory is built from anticipation.",
    mood: "Restless",
    keyDetail: "a doorway, corner, or edge waiting in the frame",
    timeFeeling: "the minute before leaving",
  },
  {
    title: "The Day Made a Little Room",
    summary:
      "The photos hold a tender pause: ordinary objects, nearby people, and the rare feeling of not needing to rush.",
    mood: "Held",
    keyDetail: "soft space around the subject",
    timeFeeling: "a quiet pocket of time",
  },
  {
    title: "Nothing Was Staged",
    summary:
      "The strongest part of the memory is how unarranged it feels. AI reads the looseness as the point.",
    mood: "Unscripted",
    keyDetail: "an imperfect blur that makes it feel alive",
    timeFeeling: "right after something funny happened",
  },
];

export function analyzeMemory(files: File[]): MemoryDraft {
  const index =
    files.reduce((total, file) => total + file.name.length + file.size, 0) %
    draftSeeds.length;
  const seed = draftSeeds[index];

  return {
    ...seed,
    sourcePhotoCount: Math.min(files.length, 6),
  };
}

export function generateComic(
  draft: MemoryDraft,
  director: DirectorMode,
): ComicPanel[] {
  const [one, two, three, four] = director.panelPalettes;
  const [lineOne, lineTwo, lineThree, lineFour] = director.speechStyle;

  return [
    {
      role: "reality-1",
      label: "Reality I",
      caption: `${draft.timeFeeling}. The first frame keeps ${draft.keyDetail} exactly where life left it.`,
      speech: lineOne,
      palette: one,
    },
    {
      role: "reality-2",
      label: "Reality II",
      caption: `AI reads the emotional center: ${draft.mood.toLowerCase()}, ${draft.sourcePhotoCount} fragments, one scene trying to become a story.`,
      speech: lineTwo,
      palette: two,
    },
    {
      role: "reinterpretation",
      label: "Reframe",
      caption: `${director.name} changes the visual language: ${director.visualLanguage.toLowerCase()}.`,
      speech: lineThree,
      palette: three,
    },
    {
      role: "payoff",
      label: "Payoff",
      caption: `${director.endingStyle}. ${draft.title} becomes less about what happened and more about why it stayed.`,
      speech: lineFour,
      palette: four,
    },
  ];
}

export const seedMemories: Memory[] = [
  {
    id: "rain-window",
    createdAt: "2026-06-02T20:12:00.000Z",
    title: "The Rain Kept the Lights On",
    summary:
      "A quiet evening walk became a small proof that the city can still feel personal.",
    mood: "Luminous",
    keyDetail: "neon reflected in rainwater",
    timeFeeling: "after dinner, just before the streets emptied",
    sourcePhotoCount: 3,
    director: directorModes[2],
    photos: [
      "linear-gradient(135deg, #111827 0%, #7f1d1d 54%, #f59e0b 100%)",
      "linear-gradient(135deg, #0f172a 0%, #334155 55%, #fb7185 100%)",
    ],
    panels: generateComic(
      {
        title: "The Rain Kept the Lights On",
        summary:
          "A quiet evening walk became a small proof that the city can still feel personal.",
        mood: "Luminous",
        keyDetail: "neon reflected in rainwater",
        timeFeeling: "after dinner, just before the streets emptied",
        sourcePhotoCount: 3,
      },
      directorModes[2],
    ),
  },
  {
    id: "market-sunday",
    createdAt: "2026-05-19T12:42:00.000Z",
    title: "Sunday Had Peaches",
    summary:
      "A market run turned into a warm record of appetite, color, and being unhurried.",
    mood: "Tender",
    keyDetail: "peaches arranged like a tiny chorus",
    timeFeeling: "late morning moving slowly",
    sourcePhotoCount: 4,
    director: directorModes[0],
    photos: [
      "linear-gradient(135deg, #78350f 0%, #facc15 50%, #fafaf9 100%)",
      "linear-gradient(135deg, #fb7185 0%, #fdba74 52%, #fef3c7 100%)",
    ],
    panels: generateComic(
      {
        title: "Sunday Had Peaches",
        summary:
          "A market run turned into a warm record of appetite, color, and being unhurried.",
        mood: "Tender",
        keyDetail: "peaches arranged like a tiny chorus",
        timeFeeling: "late morning moving slowly",
        sourcePhotoCount: 4,
      },
      directorModes[0],
    ),
  },
];

export function getStoredMemories() {
  if (typeof window === "undefined") return seedMemories;

  const stored = window.localStorage.getItem(MEMORY_STORAGE_KEY);
  if (!stored) return seedMemories;

  try {
    const parsed = JSON.parse(stored) as Partial<Memory>[];
    const memories = parsed
      .filter((memory) => memory.title && memory.summary)
      .map((memory, index) => {
        const director =
          typeof memory.director === "object" && memory.director?.id
            ? memory.director
            : directorModes[index % directorModes.length];
        const draft: MemoryDraft = {
          title: memory.title ?? draftSeeds[index % draftSeeds.length].title,
          summary:
            memory.summary ?? draftSeeds[index % draftSeeds.length].summary,
          mood: memory.mood ?? draftSeeds[index % draftSeeds.length].mood,
          keyDetail:
            memory.keyDetail ??
            draftSeeds[index % draftSeeds.length].keyDetail,
          timeFeeling:
            memory.timeFeeling ??
            draftSeeds[index % draftSeeds.length].timeFeeling,
          sourcePhotoCount: memory.sourcePhotoCount ?? memory.photos?.length ?? 1,
        };

        return {
          ...draft,
          id: memory.id ?? `stored-${index}`,
          createdAt:
            memory.createdAt ??
            (memory as Partial<Memory> & { date?: string }).date ??
            new Date().toISOString(),
          director,
          photos: memory.photos?.length
            ? memory.photos
            : [director.posterGradient],
          panels: memory.panels?.length
            ? memory.panels
            : generateComic(draft, director),
        };
      });

    return memories.length ? memories : seedMemories;
  } catch {
    return seedMemories;
  }
}

export function persistMemories(memories: Memory[]) {
  window.localStorage.setItem(MEMORY_STORAGE_KEY, JSON.stringify(memories));
}

export function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
  }).format(new Date(value));
}

export function monthLabel(value: string) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}
