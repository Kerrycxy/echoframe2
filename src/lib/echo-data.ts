export const MEMORY_STORAGE_KEY = "echoframe.memories.v2";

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
  connection: string;
  beyondLifeStory: string;
  whyItStayed: string;
  sourcePhotoCount: number;
};

export type ComicPanel = {
  role: PanelRole;
  label: string;
  caption: string;
  speech: string;
  palette: string;
  imageUrl?: string;
};

export type MemoryVideo = {
  id: string;
  label: string;
  duration: number;
  videoUrl: string;
};

export type Memory = MemoryDraft & {
  id: string;
  createdAt: string;
  director: DirectorMode;
  photos: string[];
  panels: ComicPanel[];
  coverImage?: string;
  video?: MemoryVideo;
};

const borrowedLightSourcePhotos = [
  "/sources/borrowed-light-1.jpg",
  "/sources/borrowed-light-2.jpg",
  "/sources/borrowed-light-3.jpg",
];

export const directorModes: DirectorMode[] = [
  {
    id: "life-documentary",
    name: "生活纪录片",
    tone: "克制、亲密、真实",
    visualLanguage: "手持日光、自然停顿、细小的人类动作",
    endingStyle: "诚实的结尾",
    accent: "#7c6f64",
    posterGradient: "linear-gradient(135deg, #292524 0%, #78716c 56%, #e7e5e4 100%)",
    panelPalettes: [
      "from-stone-900 via-stone-600 to-stone-200",
      "from-neutral-800 via-stone-500 to-amber-100",
      "from-zinc-800 via-stone-400 to-white",
      "from-stone-950 via-stone-700 to-stone-100",
    ],
    speechStyle: ["先别剪。", "它比看起来更重要。", "这里不要配乐。", "这就是那一幕。"],
  },
  {
    id: "studio-ghibli",
    name: "吉卜力",
    tone: "温柔、奇妙、治愈",
    visualLanguage: "柔软天空、温暖房间、风、食物、自然的回应",
    endingStyle: "安静的魔法归来",
    accent: "#6f8f72",
    posterGradient: "linear-gradient(135deg, #3f6212 0%, #a3b18a 50%, #fef3c7 100%)",
    panelPalettes: [
      "from-lime-900 via-emerald-500 to-amber-100",
      "from-teal-800 via-sky-200 to-yellow-100",
      "from-emerald-700 via-lime-300 to-orange-100",
      "from-stone-800 via-green-300 to-amber-50",
    ],
    speechStyle: ["空气醒了。", "连街道都在听。", "跟着那阵小风。", "现在可以回家了。"],
  },
  {
    id: "wong-kar-wai",
    name: "王家卫",
    tone: "浪漫、饱和、未完成",
    visualLanguage: "反射、深夜街道、近景、停留过久的眼神",
    endingStyle: "美丽的差一点",
    accent: "#9f1239",
    posterGradient: "linear-gradient(135deg, #111827 0%, #7f1d1d 54%, #f59e0b 100%)",
    panelPalettes: [
      "from-slate-950 via-red-900 to-amber-300",
      "from-zinc-900 via-fuchsia-900 to-orange-200",
      "from-red-950 via-rose-700 to-yellow-200",
      "from-black via-red-900 to-stone-200",
    ],
    speechStyle: ["趁灯还没变。", "我们既太早，也太晚。", "倒影先知道。", "保留那个差一点。"],
  },
  {
    id: "parallel-universe",
    name: "平行宇宙",
    tone: "超现实、好奇、开阔",
    visualLanguage: "分裂现实、双重画面、不可能的巧合",
    endingStyle: "一扇没关上的门",
    accent: "#0f766e",
    posterGradient: "linear-gradient(135deg, #0f172a 0%, #0f766e 50%, #f5f5f4 100%)",
    panelPalettes: [
      "from-slate-950 via-cyan-800 to-stone-100",
      "from-indigo-950 via-teal-500 to-white",
      "from-violet-950 via-cyan-500 to-amber-100",
      "from-stone-950 via-teal-700 to-lime-100",
    ],
    speechStyle: ["这发生过两次。", "另一个你向左走了。", "这个房间有孪生体。", "两个结局都是真的。"],
  },
  {
    id: "future-self",
    name: "未来的自己",
    tone: "温柔、清醒、回望",
    visualLanguage: "来自未来的信、柔焦、生活继续开花的证明",
    endingStyle: "来自之后的留言",
    accent: "#b45309",
    posterGradient: "linear-gradient(135deg, #3f3f46 0%, #b45309 50%, #fffbeb 100%)",
    panelPalettes: [
      "from-zinc-900 via-amber-700 to-stone-100",
      "from-stone-800 via-yellow-600 to-orange-100",
      "from-neutral-900 via-amber-500 to-white",
      "from-stone-950 via-yellow-700 to-amber-50",
    ],
    speechStyle: ["你以后会想念这个版本。", "我保证你当时注意到了。", "把它写下来。", "你已经在成为了。"],
  },
  {
    id: "comedy",
    name: "喜剧",
    tone: "明亮、人味、轻微混乱",
    visualLanguage: "反应镜头、节奏、微小反转、善意笑点",
    endingStyle: "温暖的包袱",
    accent: "#ca8a04",
    posterGradient: "linear-gradient(135deg, #78350f 0%, #facc15 50%, #fafaf9 100%)",
    panelPalettes: [
      "from-amber-800 via-yellow-400 to-stone-50",
      "from-orange-700 via-amber-300 to-white",
      "from-stone-900 via-yellow-500 to-orange-100",
      "from-neutral-900 via-amber-500 to-stone-100",
    ],
    speechStyle: ["问题不大。", "应该没人看见。", "等一下反应。", "解释前先剪掉。"],
  },
  {
    id: "black-mirror",
    name: "黑镜",
    tone: "冷峻、不安、推想",
    visualLanguage: "屏幕、记忆循环、玻璃反射、精致的不适感",
    endingStyle: "安静的寒意",
    accent: "#334155",
    posterGradient: "linear-gradient(135deg, #020617 0%, #334155 55%, #e2e8f0 100%)",
    panelPalettes: [
      "from-slate-950 via-slate-700 to-cyan-100",
      "from-black via-slate-600 to-white",
      "from-slate-950 via-cyan-900 to-slate-100",
      "from-black via-zinc-700 to-blue-100",
    ],
    speechStyle: ["是否同意被记住？", "档案正在学习。", "增强这段感受。", "到底是谁保存了谁？"],
  },
  {
    id: "coming-of-age",
    name: "成长电影",
    tone: "躁动、明亮、真诚",
    visualLanguage: "运动模糊、第一次跨越、开放道路、诚实的脸",
    endingStyle: "跨过一个小门槛",
    accent: "#be123c",
    posterGradient: "linear-gradient(135deg, #1f2937 0%, #be123c 48%, #fed7aa 100%)",
    panelPalettes: [
      "from-gray-900 via-rose-600 to-orange-100",
      "from-slate-800 via-pink-400 to-yellow-100",
      "from-stone-900 via-red-400 to-amber-100",
      "from-zinc-950 via-rose-500 to-stone-50",
    ],
    speechStyle: ["这是之前的我们。", "来不及也要跑。", "别装酷。", "我们跨过去了。"],
  },
  {
    id: "anime-hero",
    name: "动漫英雄",
    tone: "戏剧化、动势、胜利感",
    visualLanguage: "速度线、内心决意、日常任务的英雄感",
    endingStyle: "赢来的胜利",
    accent: "#dc2626",
    posterGradient: "linear-gradient(135deg, #111827 0%, #dc2626 50%, #fef08a 100%)",
    panelPalettes: [
      "from-slate-950 via-red-700 to-yellow-200",
      "from-zinc-900 via-orange-500 to-white",
      "from-red-950 via-yellow-500 to-stone-50",
      "from-black via-red-600 to-amber-100",
    ],
    speechStyle: ["这是我的日常篇章。", "集中在这一格。", "最终记忆技。", "我把它带走了。"],
  },
];

export const defaultDirector = directorModes[0];

const draftSeeds = [
  {
    title: "小天气系统",
    summary: "光线、停顿和距离让这一天像被悄悄导演过。",
    mood: "柔软电流",
    keyDetail: "午后反光",
    timeFeeling: "傍晚之前",
    connection: "三张照片都像在等待同一场天气变化。",
    beyondLifeStory: "一个普通下午被看不见的气压改写，三处细节连成一封来自明天的信。",
    whyItStayed: "它抓住了普通一天开始显得有意图的瞬间。",
  },
  {
    title: "留下来的普通场景",
    summary: "随手拍下的动作里，藏着一个不愿消失的镜头。",
    mood: "微苦",
    keyDetail: "未摆拍的手势",
    timeFeeling: "不赶时间",
    connection: "它们共享一种还没说出口的停顿。",
    beyondLifeStory: "照片里的动作其实属于同一个角色：一个正在学会告别旧日常的人。",
    whyItStayed: "它留下来，因为没人为镜头表演，所以显得诚实。",
  },
  {
    title: "金色时刻的证据",
    summary: "颜色、食欲和移动感，把在场这件事变得具体。",
    mood: "日光",
    keyDetail: "偏心的亮物",
    timeFeeling: "微吵的金色时刻",
    connection: "颜色、距离和光线把三张照片拉进同一条时间线。",
    beyondLifeStory: "这些小物件像被太阳短暂任命，负责证明今天不是普通的一天。",
    whyItStayed: "颜色、靠近和一点不完美，让画面像还在呼吸。",
  },
  {
    title: "改变前四分钟",
    summary: "即使什么都没发生，画面里也有一种即将开始的预感。",
    mood: "躁动",
    keyDetail: "等待的边缘",
    timeFeeling: "离开之前",
    connection: "每张照片都指向一个即将打开的出口。",
    beyondLifeStory: "现实没有发生巨变，但画面像预告片一样暗示：另一个版本的你已经出发。",
    whyItStayed: "它保存了变化前的电荷：还没发生，却已经很满。",
  },
  {
    title: "那天让出一点空间",
    summary: "物件、靠近的人和停顿，让时间短暂变得宽一点。",
    mood: "被安放",
    keyDetail: "主体旁的留白",
    timeFeeling: "安静夹层",
    connection: "三张照片都把喧闹推远，只留下被安放的感觉。",
    beyondLifeStory: "世界临时变成一间小放映厅，只为保留这段不必赶路的时间。",
    whyItStayed: "它像证据，证明那天曾短暂又清楚地为你让出空间。",
  },
  {
    title: "没有一格是摆拍",
    summary: "最动人的地方，是这些画面完全没来得及整理自己。",
    mood: "即兴",
    keyDetail: "一点模糊",
    timeFeeling: "笑出来之后",
    connection: "它们都带着一点失控，因此像同一场即兴演出的不同镜头。",
    beyondLifeStory: "那些模糊不是失误，而是现实来不及隐藏自己的证据。",
    whyItStayed: "松散就是重点，它记住了大家试图修正之前的样子。",
  },
];

export function analyzeMemory(files: File[]): MemoryDraft {
  const index =
    files.reduce((total, file) => total + file.name.length + file.size, 0) %
    draftSeeds.length;
  const seed = draftSeeds[index];

  return {
    ...seed,
    sourcePhotoCount: Math.min(files.length, 3),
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
      label: "现实一",
      caption: `生活先露出一个细节：${draft.keyDetail}。`,
      speech: lineOne,
      palette: one,
    },
    {
      role: "reality-2",
      label: "现实二",
      caption: `暗线慢慢浮现：${draft.connection}`,
      speech: lineTwo,
      palette: two,
    },
    {
      role: "reinterpretation",
      label: "重构",
      caption: `${director.name} 把现实推远一步。`,
      speech: lineThree,
      palette: three,
    },
    {
      role: "payoff",
      label: "落点",
      caption: `最后，故事超过了生活：${draft.beyondLifeStory}`,
      speech: lineFour,
      palette: four,
    },
  ];
}

export const seedMemories: Memory[] = [
  {
    id: "rain-window",
    createdAt: "2026-06-02T20:12:00.000Z",
    title: "雨夜保管员",
    summary: "雨后的街、橱窗里的灯和一把空椅子，像在替某个夜晚保管秘密。",
    mood: "潮湿霓虹",
    keyDetail: "玻璃上的红光",
    timeFeeling: "夜色刚深",
    connection: "三张照片都在反射同一盏看不见的灯。",
    beyondLifeStory: "那盏灯其实是城市的记忆放映机，只在没人说话时启动。",
    whyItStayed: "它让一次普通散步像被城市悄悄认领。",
    sourcePhotoCount: 3,
    director: directorModes[2],
    coverImage: "/covers/rain-night-keeper.png",
    photos: [
      "/sources/rain-night-keeper-1.png",
      "/sources/rain-night-keeper-2.png",
      "/sources/rain-night-keeper-3.png",
    ],
    panels: [
      {
        role: "reality-1",
        label: "现实一",
        caption: "雨街先留下玻璃上的红光。",
        speech: "趁灯还没变。",
        palette: directorModes[2].panelPalettes[0],
        imageUrl: "/comics/rain-night-keeper-1.png",
      },
      {
        role: "reality-2",
        label: "现实二",
        caption: "空椅子像在替某个夜晚占座。",
        speech: "倒影先知道。",
        palette: directorModes[2].panelPalettes[1],
        imageUrl: "/comics/rain-night-keeper-2.png",
      },
      {
        role: "reinterpretation",
        label: "重构",
        caption: "街面反光变成一间私人放映厅。",
        speech: "我们既太早，也太晚。",
        palette: directorModes[2].panelPalettes[2],
        imageUrl: "/comics/rain-night-keeper-3.png",
      },
      {
        role: "payoff",
        label: "落点",
        caption: "雨光替城市保存了没说出口的话。",
        speech: "保留那个差一点。",
        palette: directorModes[2].panelPalettes[3],
        imageUrl: "/comics/rain-night-keeper-4.png",
      },
    ],
  },
  {
    id: "market-sunday",
    createdAt: "2026-05-19T12:42:00.000Z",
    title: "星期天的桃子剧场",
    summary: "桃子、零钱和一束斜阳，把一次买菜排练成温柔的开场戏。",
    mood: "金色柔软",
    keyDetail: "桃子边缘的光",
    timeFeeling: "上午慢放",
    connection: "三张照片都把日常小物推到舞台中央。",
    beyondLifeStory: "市场在那一刻变成小型剧院，摊位负责灯光，水果负责谢幕。",
    whyItStayed: "它把一件杂事变成了值得被温柔保存的场景。",
    sourcePhotoCount: 3,
    director: directorModes[1],
    coverImage: "/covers/peach-sunday-theater.png",
    photos: [
      "/sources/peach-sunday-theater-1.png",
      "/sources/peach-sunday-theater-2.png",
      "/sources/peach-sunday-theater-3.png",
    ],
    panels: [
      {
        role: "reality-1",
        label: "现实一",
        caption: "桃子在木箱里等一束上午的光。",
        speech: "空气醒了。",
        palette: directorModes[1].panelPalettes[0],
        imageUrl: "/comics/peach-sunday-theater-1.png",
      },
      {
        role: "reality-2",
        label: "现实二",
        caption: "零钱和布料把杂事变成线索。",
        speech: "连街道都在听。",
        palette: directorModes[1].panelPalettes[1],
        imageUrl: "/comics/peach-sunday-theater-2.png",
      },
      {
        role: "reinterpretation",
        label: "重构",
        caption: "摊位悄悄搭起一座小剧场。",
        speech: "跟着那阵小风。",
        palette: directorModes[1].panelPalettes[2],
        imageUrl: "/comics/peach-sunday-theater-3.png",
      },
      {
        role: "payoff",
        label: "落点",
        caption: "日常完成一次温柔的谢幕。",
        speech: "现在可以回家了。",
        palette: directorModes[1].panelPalettes[3],
        imageUrl: "/comics/peach-sunday-theater-4.png",
      },
    ],
  },
];

export function getStoredMemories() {
  if (typeof window === "undefined") return seedMemories;

  const stored = window.localStorage.getItem(MEMORY_STORAGE_KEY);
  if (!stored) return seedMemories;

  try {
    const parsed = JSON.parse(stored) as Partial<Memory>[];
    const memories = mergeWithSeedMemories(normalizeMemories(parsed));

    return memories.length ? memories : seedMemories;
  } catch {
    return seedMemories;
  }
}

export function normalizeMemories(memories: Partial<Memory>[]) {
  return memories
    .filter((memory) => memory.title && memory.summary)
    .map((memory, index) => {
      const seedMemory = seedMemories.find((seed) => seed.id === memory.id);

      if (seedMemory) return seedMemory;

      const storedDirectorId =
        typeof memory.director === "object" ? memory.director?.id : undefined;
      const director =
        directorModes.find((mode) => mode.id === storedDirectorId) ??
        directorModes[index % directorModes.length];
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
        connection:
          memory.connection ??
          draftSeeds[index % draftSeeds.length].connection,
        beyondLifeStory:
          memory.beyondLifeStory ??
          draftSeeds[index % draftSeeds.length].beyondLifeStory,
        whyItStayed:
          memory.whyItStayed ??
          draftSeeds[index % draftSeeds.length].whyItStayed,
        sourcePhotoCount: memory.sourcePhotoCount ?? memory.photos?.length ?? 1,
      };

      const panels = memory.panels?.length ? memory.panels : generateComic(draft, director);
      const photos = isBorrowedLightMemory(memory)
        ? borrowedLightSourcePhotos
        : normalizePhotoSources(memory.photos, panels, director);

      return {
        ...draft,
        id: memory.id ?? `stored-${index}`,
        createdAt:
          memory.createdAt ??
          (memory as Partial<Memory> & { date?: string }).date ??
          new Date().toISOString(),
        director,
        photos,
        panels,
        coverImage:
          memory.coverImage ??
          panels.find((panel) => panel.imageUrl)?.imageUrl ??
          photos[0] ??
          director.posterGradient,
        video: normalizeMemoryVideo(memory.video),
      };
    });
}

function normalizeMemoryVideo(video: Partial<MemoryVideo> | undefined) {
  if (!video?.id || !video.videoUrl) return undefined;

  return {
    id: video.id,
    label: video.label ?? "记忆短片",
    duration: video.duration ?? 10,
    videoUrl: video.videoUrl,
  };
}

function isBorrowedLightMemory(memory: Partial<Memory>) {
  return (
    memory.id === "3acdac41-5aa6-49b3-bb44-6052853b78a3" ||
    memory.title === "《借光的人》"
  );
}

export function mergeWithSeedMemories(memories: Memory[]) {
  const memoryIds = new Set(memories.map((memory) => memory.id));
  const missingSeeds = seedMemories.filter((memory) => !memoryIds.has(memory.id));

  return [...memories, ...missingSeeds];
}

export function persistMemories(memories: Memory[]) {
  const payload = JSON.stringify(memories.map(toStorageMemory));

  try {
    window.localStorage.setItem(MEMORY_STORAGE_KEY, payload);
  } catch {
    window.localStorage.removeItem(MEMORY_STORAGE_KEY);
    try {
      window.localStorage.setItem(MEMORY_STORAGE_KEY, payload);
    } catch {
      // Backend history remains the source of truth for image-heavy memories.
    }
  }
}

function toStorageMemory(memory: Memory): Memory {
  const lightweightPhotos = memory.photos.filter(
    (photo) => !photo.startsWith("data:") && !photo.startsWith("blob:"),
  );
  const lightweightPanels = memory.panels.map((panel) => ({
    ...panel,
    imageUrl: panel.imageUrl?.startsWith("data:") ? undefined : panel.imageUrl,
  }));
  const coverImage = memory.coverImage?.startsWith("data:")
    ? lightweightPhotos[0]
    : memory.coverImage;

  return {
    ...memory,
    photos: lightweightPhotos,
    panels: lightweightPanels,
    coverImage,
  };
}

function normalizePhotoSources(
  photos: string[] | undefined,
  panels: ComicPanel[],
  director: DirectorMode,
) {
  const validPhotos =
    photos?.filter((photo) => !photo.startsWith("blob:")) ?? [];

  if (validPhotos.length >= 3) return validPhotos.slice(0, 3);

  const panelImages = panels
    .map((panel) => panel.imageUrl)
    .filter((imageUrl): imageUrl is string => Boolean(imageUrl));

  return [...validPhotos, ...panelImages, director.posterGradient].slice(0, 3);
}

export function formatDate(value: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    month: "short",
    day: "numeric",
  }).format(new Date(value));
}

export function monthLabel(value: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}
