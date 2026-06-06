import { NextRequest } from "next/server";

import { type Memory } from "@/lib/echo-data";
import { readMemoryHistory, saveMemoryToHistory } from "@/lib/server/memory-store";
import { apiErrorResponse } from "@/lib/server/openai";

export const runtime = "nodejs";

export async function GET() {
  try {
    const memories = await readMemoryHistory();

    return Response.json({ memories });
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const memory = (await request.json()) as Partial<Memory>;

    if (!memory.id || !memory.title || !memory.summary || !memory.panels?.length) {
      return Response.json(
        { error: "需要完整的记忆和漫画内容" },
        { status: 400 },
      );
    }

    const memories = await saveMemoryToHistory(memory as Memory);

    return Response.json({ memories });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
