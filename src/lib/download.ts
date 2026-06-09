import { type ComicPanel, type Memory } from "@/lib/echo-data";

function safeFilename(value: string) {
  return value
    .trim()
    .replace(/[\\/:*?"<>|]/g, "")
    .replace(/\s+/g, "-")
    .slice(0, 48);
}

async function saveBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function imageSourceToBlob(source: string) {
  const response = await fetch(source);

  if (!response.ok) {
    throw new Error("无法读取图片文件");
  }

  return response.blob();
}

function renderFallbackPanelImage(panel: ComicPanel, memory: Memory) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("无法创建图片画布");
  }

  const gradient = context.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, "#1c1917");
  gradient.addColorStop(0.52, memory.director.accent);
  gradient.addColorStop(1, "#f5f5f4");
  context.fillStyle = gradient;
  context.fillRect(0, 0, canvas.width, canvas.height);

  return canvas.toDataURL("image/png");
}

export async function downloadComicPanel(panel: ComicPanel, memory: Memory) {
  const baseName = safeFilename(`${memory.title}-${panel.label}`) || "echoframe";
  const blob = await imageSourceToBlob(
    panel.imageUrl ?? renderFallbackPanelImage(panel, memory),
  );

  await saveBlob(blob, `${baseName}.png`);
}

export async function downloadAllComicPanels(memory: Memory) {
  for (const panel of memory.panels) {
    await downloadComicPanel(panel, memory);
    await new Promise((resolve) => window.setTimeout(resolve, 180));
  }
}

export async function downloadMemoryVideo(videoUrl: string, memory: Memory) {
  const baseName = safeFilename(`${memory.title}-记忆短片`) || "echoframe-video";
  const response = await fetch(videoUrl);

  if (!response.ok) {
    throw new Error("无法读取视频文件");
  }

  await saveBlob(await response.blob(), `${baseName}.mp4`);
}
