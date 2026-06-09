import OpenAI from "openai";

export const apiBaseUrl = process.env.OPENAI_BASE_URL;
export const textModel = process.env.OPENAI_TEXT_MODEL ?? "gpt-5.5";
export const imageModel = process.env.OPENAI_IMAGE_MODEL ?? "gpt-image-1.5";
export const requestTimeoutMs = Number(process.env.OPENAI_TIMEOUT_MS ?? 120000);

export function getOpenAIClient() {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("尚未配置 OPENAI_API_KEY");
  }

  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: apiBaseUrl,
    timeout: requestTimeoutMs,
  });
}

export function apiErrorResponse(error: unknown) {
  const rawMessage =
    error instanceof Error ? error.message : "服务器发生未知错误";
  const message = normalizeApiErrorMessage(rawMessage);

  return Response.json(
    {
      error: message,
    },
    {
      status:
        rawMessage.includes("OPENAI_API_KEY") ||
        rawMessage.includes("VIDEO_API_KEY")
          ? 500
          : 400,
    },
  );
}

function normalizeApiErrorMessage(message: string) {
  const lowerMessage = message.toLowerCase();

  if (
    message.includes("401") ||
    message.includes("无效的令牌") ||
    lowerMessage.includes("invalid token") ||
    lowerMessage.includes("invalid api key")
  ) {
    return "视频生成令牌无效或与当前接口地址不匹配。请检查 VIDEO_API_KEY / OPENAI_API_KEY 和 VIDEO_API_BASE_URL / OPENAI_BASE_URL。";
  }

  return message.replace(/\s*\(request id:[^)]+\)/gi, "");
}
