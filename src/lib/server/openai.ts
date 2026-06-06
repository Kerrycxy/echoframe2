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
  const message =
    error instanceof Error ? error.message : "服务器发生未知错误";

  return Response.json(
    {
      error: message,
    },
    {
      status: message.includes("OPENAI_API_KEY") ? 500 : 400,
    },
  );
}
