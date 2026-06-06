import {
  type ComicPanel,
  type DirectorMode,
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
