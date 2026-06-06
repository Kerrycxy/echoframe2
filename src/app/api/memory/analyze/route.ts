import { NextRequest } from "next/server";

import { apiErrorResponse, getOpenAIClient, textModel } from "@/lib/server/openai";

export const runtime = "nodejs";

type AnalyzePayload = {
  photos: Array<{
    name?: string;
    type?: string;
    size?: number;
    lastModified?: number;
    dataUrl?: string;
  }>;
};

export async function POST(request: NextRequest) {
  try {
    const { photos } = (await request.json()) as AnalyzePayload;

    if (photos?.length !== 3) {
      return Response.json(
        { error: "需要上传三张不同的照片" },
        { status: 400 },
      );
    }

    const client = getOpenAIClient();
    const response = await client.chat.completions.create({
      model: textModel,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "你是 EchoFrame 的 AI Life Director。用户会上传三张不同生活照片。你的任务不是描述相册，而是找出三张照片之间隐藏的关联，并把它们编织成一个超出生活本身、带一点电影感和想象力的故事。只返回紧凑 JSON，不要 markdown，不要解释。必需字符串字段：title, summary, mood, keyDetail, timeFeeling, connection, beyondLifeStory, whyItStayed。",
        },
        {
          role: "user",
          content: [
            {
              type: "text",
              text:
                "请把三张照片当作同一个故事的三个证据：1. 找出它们在情绪、物件、光线、空间或动作上的关联；2. 编织一个超出日常生活的故事，但不要变成廉价科幻；3. title 像一部短片名；summary 不超过 32 个汉字；mood 不超过 6 个汉字；keyDetail 不超过 12 个汉字；timeFeeling 不超过 12 个汉字；connection 不超过 34 个汉字；beyondLifeStory 不超过 44 个汉字；whyItStayed 不超过 34 个汉字。",
            },
            ...photos
              .slice(0, 6)
              .filter((photo) => photo.dataUrl)
              .map((photo) => ({
                type: "image_url" as const,
                image_url: {
                  url: photo.dataUrl as string,
                },
              })),
            {
              type: "text",
              text: `照片元数据：${JSON.stringify(
                photos.slice(0, 6).map((photo) => ({
                  name: photo.name,
                  type: photo.type,
                  size: photo.size,
                  lastModified: photo.lastModified,
                })),
              )}`,
            },
          ],
        },
      ],
    });

    const text = response.choices[0]?.message.content;
    if (!text) {
      throw new Error("记忆分析没有返回内容");
    }

    try {
      return Response.json(JSON.parse(text));
    } catch {
      return Response.json({
        title: "请求留下的场景",
        summary:
          "三张照片之间出现了一条隐秘的故事线。",
        mood: "未完成",
        keyDetail: "三张生活碎片",
        timeFeeling: "刚刚发生之后",
        connection: "它们都像在指向同一个尚未发生的场景。",
        beyondLifeStory: "普通生活被重新剪辑成一部关于预感的短片。",
        whyItStayed:
          text.slice(0, 80) || "它留下来，因为三张照片共同制造了一种预感。",
      });
    }
  } catch (error) {
    return apiErrorResponse(error);
  }
}
