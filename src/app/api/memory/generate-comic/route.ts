import { NextRequest } from "next/server";

import { apiErrorResponse, getOpenAIClient, imageModel } from "@/lib/server/openai";

export const runtime = "nodejs";

type ComicPayload = {
  draft: {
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
  director: {
    name: string;
    tone: string;
    visualLanguage: string;
    endingStyle: string;
  };
  photos: string[];
};

const panelSpecs = [
  {
    role: "reality-1",
    label: "现实一",
    caption: "现实第一张：保留生活证据。",
  },
  {
    role: "reality-2",
    label: "现实二",
    caption: "现实第二张：揭示三张照片的关联。",
  },
  {
    role: "reinterpretation",
    label: "重构",
    caption: "第三格：导演模式把现实推向想象。",
  },
  {
    role: "payoff",
    label: "落点",
    caption: "第四格：超出生活的情绪落点。",
  },
] as const;

export async function POST(request: NextRequest) {
  try {
    const payload = (await request.json()) as ComicPayload;

    if (!payload.draft || !payload.director || payload.photos?.length !== 3) {
      return Response.json(
        { error: "需要故事草稿、导演模式和三张照片" },
        { status: 400 },
      );
    }

    const client = getOpenAIClient();
    const panels = await Promise.all(
      panelSpecs.map(async (spec) => {
      const prompt = [
        `为四格电影漫画《${payload.draft.title}》生成「${spec.label}」。`,
        "用户提供了三张不同生活照片。你要把它们当作同一个记忆宇宙的三个证据，而不是做相册拼贴。",
        `记忆摘要：${payload.draft.summary}`,
        `三张照片的隐藏关联：${payload.draft.connection}`,
        `超出生活的故事：${payload.draft.beyondLifeStory}`,
        `情绪：${payload.draft.mood}`,
        `关键细节：${payload.draft.keyDetail}`,
        `时间感：${payload.draft.timeFeeling}`,
        `为什么留下：${payload.draft.whyItStayed}`,
        `导演模式：${payload.director.name}`,
        `导演语气：${payload.director.tone}`,
        `视觉语言：${payload.director.visualLanguage}`,
        `结尾策略：${payload.director.endingStyle}`,
        `本格目的：${spec.caption}`,
        "风格：高级电影感漫画，社论式构图，情绪克制但有想象力，把普通生活推向一点超现实。不要科技霓虹感，不要社交媒体 UI，不要在图片中出现文字、字幕或对白气泡。",
      ].join("\n");

      const image = await client.images.generate({
        model: imageModel,
        prompt,
        size: "1024x1024",
      });

      const imageData = image.data?.[0];
      const generatedUrl = imageData?.b64_json
        ? `data:image/png;base64,${imageData.b64_json}`
        : imageData?.url;

      if (!generatedUrl) {
        throw new Error("生图接口没有返回图片数据");
      }

      const imageUrl = generatedUrl.startsWith("data:")
        ? generatedUrl
        : await remoteImageToDataUrl(generatedUrl);

      return {
        ...spec,
        imageUrl,
      };
      }),
    );

    return Response.json({ panels });
  } catch (error) {
    return apiErrorResponse(error);
  }
}

async function remoteImageToDataUrl(url: string) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("无法读取生成后的图片");
  }

  const contentType = response.headers.get("content-type") ?? "image/png";
  const buffer = Buffer.from(await response.arrayBuffer());

  return `data:${contentType};base64,${buffer.toString("base64")}`;
}
