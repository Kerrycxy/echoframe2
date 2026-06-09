import {
  type ComicPanel,
  type DirectorMode,
  type Memory,
  type MemoryVideo,
  type MemoryDraft,
  generateComic,
} from "@/lib/echo-data";

export async function fileToDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export async function analyzeMemoryWithAI(files: File[]): Promise<MemoryDraft> {
  if (files.length !== 3) {
    throw new Error("请上传三张不同的照片");
  }

  const photos = await Promise.all(
    files.slice(0, 3).map(async (file) => ({
      name: file.name,
      type: file.type,
      size: file.size,
      lastModified: file.lastModified,
      dataUrl: await fileToDataUrl(file),
    })),
  );

  const response = await fetch("/api/memory/analyze", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ photos }),
  });

  if (!response.ok) {
    const payload = (await response.json()) as { error?: string };
    throw new Error(payload.error ?? "记忆分析失败");
  }

  const draft = (await response.json()) as Omit<MemoryDraft, "sourcePhotoCount">;

  return {
    ...draft,
    sourcePhotoCount: 3,
  };
}

export async function generateComicWithAI({
  director,
  draft,
  files,
}: {
  director: DirectorMode;
  draft: MemoryDraft;
  files: File[];
}): Promise<ComicPanel[]> {
  if (files.length !== 3) {
    throw new Error("生成漫画需要三张照片");
  }

  const photos = await Promise.all(files.slice(0, 3).map(fileToDataUrl));
  const response = await fetch("/api/memory/generate-comic", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      draft,
      director,
      photos,
    }),
  });

  if (!response.ok) {
    const payload = (await response.json()) as { error?: string };
    throw new Error(payload.error ?? "漫画生成失败");
  }

  const payload = (await response.json()) as {
    panels: Array<{
      role: ComicPanel["role"];
      label: string;
      caption: string;
      imageUrl: string;
    }>;
  };
  const mockPanels = generateComic(draft, director);

  return payload.panels.map((panel, index) => ({
    ...mockPanels[index],
    ...panel,
    speech: mockPanels[index]?.speech ?? "",
    palette: mockPanels[index]?.palette ?? "from-stone-900 to-stone-200",
  }));
}

export type GeneratedMemoryVideo = MemoryVideo;

export async function generateMemoryVideos(
  memory: Memory,
): Promise<GeneratedMemoryVideo> {
  const referenceImage = await createStoryboardReferenceImage(memory.panels);
  const response = await fetch("/api/memory/generate-video", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      memory: {
        title: memory.title,
        summary: memory.summary,
        mood: memory.mood,
        connection: memory.connection,
        beyondLifeStory: memory.beyondLifeStory,
        director: memory.director,
        referenceImage,
        panels: memory.panels,
      },
    }),
  });

  if (!response.ok) {
    const payload = (await response.json()) as { error?: string };
    throw new Error(payload.error ?? "视频生成失败");
  }

  const payload = (await response.json()) as { video: GeneratedMemoryVideo };

  return payload.video;
}

async function createStoryboardReferenceImage(panels: ComicPanel[]) {
  const imageUrls = panels
    .map((panel) => panel.imageUrl)
    .filter((imageUrl): imageUrl is string => Boolean(imageUrl));

  if (imageUrls.length !== 4) {
    throw new Error("生成视频需要四张漫画图片");
  }

  const images = await Promise.all(imageUrls.map(loadImage));
  const size = 1024;
  const gap = 24;
  const cell = (size - gap) / 2;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("无法创建视频参考图");
  }

  context.fillStyle = "#11100f";
  context.fillRect(0, 0, size, size);

  images.forEach((image, index) => {
    const x = index % 2 === 0 ? 0 : cell + gap;
    const y = index < 2 ? 0 : cell + gap;
    drawCoverImage(context, image, x, y, cell, cell);
  });

  return canvas.toDataURL("image/jpeg", 0.92);
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("无法读取漫画图片"));
    image.src = src;
  });
}

function drawCoverImage(
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  x: number,
  y: number,
  width: number,
  height: number,
) {
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const drawWidth = image.naturalWidth * scale;
  const drawHeight = image.naturalHeight * scale;
  const drawX = x + (width - drawWidth) / 2;
  const drawY = y + (height - drawHeight) / 2;

  context.drawImage(image, drawX, drawY, drawWidth, drawHeight);
}
