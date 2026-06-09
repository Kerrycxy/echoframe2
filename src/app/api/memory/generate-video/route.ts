import { NextRequest } from "next/server";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import OpenAI from "openai";

import { apiErrorResponse, requestTimeoutMs } from "@/lib/server/openai";

export const runtime = "nodejs";

type VideoPayload = {
  memory: {
    title: string;
    summary: string;
    mood: string;
    connection: string;
    beyondLifeStory: string;
    director: {
      name: string;
      tone: string;
      visualLanguage: string;
      endingStyle: string;
    };
    referenceImage: string;
    panels: Array<{
      label: string;
      caption: string;
      speech: string;
      imageUrl?: string;
    }>;
  };
};

const videoBaseUrl =
  process.env.VIDEO_API_BASE_URL ??
  process.env.OPENAI_BASE_URL ??
  "https://api.openai-next.com/v1";
const videoApiKey = process.env.VIDEO_API_KEY ?? process.env.OPENAI_API_KEY;
const videoModel = process.env.VIDEO_MODEL ?? "sora-2";
const maxPolls = 90;
const pollDelayMs = 4000;

export async function POST(request: NextRequest) {
  try {
    const payload = (await request.json()) as VideoPayload;
    const panels = payload.memory?.panels?.filter((panel) => panel.imageUrl);

    if (!payload.memory || !payload.memory.referenceImage || panels?.length !== 4) {
      return Response.json(
        { error: "生成视频需要完整的四格漫画图片" },
        { status: 400 },
      );
    }

    const client = getVideoClient();
    const created = await client.videos.create({
      model: videoModel,
      prompt: buildVideoPrompt(payload.memory),
      input_reference: {
        image_url: payload.memory.referenceImage,
      },
      seconds: "10" as never,
      size: "720x1280",
    });
    const completed = await waitForVideo(client, created.id);
    const content = await client.videos.downloadContent(completed.id, {
      variant: "video",
    });
    const videoUrl = await saveVideoResponse(content, completed.id);

    return Response.json({
      video: {
        id: completed.id,
        label: "记忆短片",
        duration: 10,
        videoUrl,
      },
    });
  } catch (error) {
    return apiErrorResponse(error);
  }
}

function getVideoClient() {
  if (!videoApiKey) {
    throw new Error("尚未配置 VIDEO_API_KEY 或 OPENAI_API_KEY");
  }

  return new OpenAI({
    apiKey: videoApiKey,
    baseURL: videoBaseUrl,
    timeout: requestTimeoutMs,
  });
}

async function waitForVideo(client: OpenAI, videoId: string) {
  for (let attempt = 0; attempt < maxPolls; attempt += 1) {
    const video = await client.videos.retrieve(videoId);

    if (video.status === "completed") return video;

    if (video.status === "failed") {
      throw new Error(video.error?.message ?? "Sora 视频生成失败");
    }

    await delay(pollDelayMs);
  }

  throw new Error("Sora 视频生成超时，请稍后重试");
}

function buildVideoPrompt(memory: VideoPayload["memory"]) {
  const panelStory = memory.panels
    .map(
      (panel, index) =>
        `${index + 1}. ${panel.label}：${panel.caption}；情绪对白：${panel.speech}`,
    )
    .join("\n");

  return [
    `把四格记忆漫画《${memory.title}》生成一段完整、连续、自然流动的记忆短片。`,
    "输入图片是一张 2×2 四格分镜参考板，只用于理解四张画面的角色、场景、色彩和叙事顺序；不要把它直接做成拼贴画，不要保留分隔线。",
    `总叙事：${memory.summary}`,
    `照片关联：${memory.connection}`,
    `超出生活的故事：${memory.beyondLifeStory}`,
    `四格分镜顺序：\n${panelStory}`,
    `导演模式：${memory.director.name}`,
    `导演语气：${memory.director.tone}`,
    `视觉语言：${memory.director.visualLanguage}`,
    `结尾策略：${memory.director.endingStyle}`,
    "视频要求：一段 10 秒竖屏短片，按四格叙事从现实进入重构，再落到情绪结尾。",
    "镜头运动要克制自然，像电影摄影里的慢推、轻微摇移、焦点呼吸和光影流动，不要快速剪辑。",
    "风格必须与四张图一致，保持同一色彩体系、同一材质颗粒、同一情绪温度。",
    "不要字幕，不要文字，不要对白气泡，不要 UI，不要水印，不要突然变脸，不要廉价 AI 变形。",
  ].join("\n");
}

async function saveVideoResponse(response: Response, videoId: string) {
  const contentType = response.headers.get("content-type") ?? "";

  if (contentType && !contentType.includes("video") && !contentType.includes("octet-stream")) {
    throw new Error(`视频接口没有返回视频文件：${contentType}`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  const outputDir = join(process.cwd(), "public", "generated-videos");
  const fileName = `${videoId}.mp4`;

  await mkdir(outputDir, { recursive: true });
  await writeFile(join(outputDir, fileName), buffer);

  return `/generated-videos/${fileName}`;
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
