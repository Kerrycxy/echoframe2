"use client";

import Link from "next/link";
import { ChevronRight, Film, Sparkles } from "lucide-react";

import { Screen } from "@/components/app/screen";
import { useEcho } from "@/components/app/echo-provider";
import { MemoryCard } from "@/components/memory/memory-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function HomeScreen() {
  const { memories, openMemory } = useEcho();

  return (
    <Screen>
      <div className="flex items-center justify-between">
        <div>
          <p className="font-serif text-2xl leading-none">EchoFrame</p>
          <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-stone-500">
            AI 人生导演
          </p>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-stone-950 text-white">
          <Film className="h-5 w-5" />
        </div>
      </div>

      <section className="pt-14">
        <Badge className="text-stone-600">私人放映</Badge>
        <h1 className="mt-5 font-serif text-5xl leading-[0.95] text-stone-900">
          晚上好
        </h1>
        <p className="mt-5 max-w-[18rem] text-xl leading-8 text-stone-600">
          今天也许会成为明天最喜欢的一段记忆。
        </p>
        <Button asChild className="mt-8 w-full justify-between">
          <Link href="/create">
            <span className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              创作记忆
            </span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        </Button>
      </section>

      <section className="mt-20">
        <div className="mb-4 flex items-end justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-stone-500">
              最近记忆
            </p>
            <h2 className="mt-1 font-serif text-2xl">来自档案</h2>
          </div>
          <span className="text-sm text-stone-500">{memories.length}</span>
        </div>

        {memories.length === 0 ? (
          <div className="rounded-[26px] border border-dashed border-stone-300 bg-stone-100/60 p-6 text-center">
            <p className="font-serif text-2xl">还没有记忆</p>
            <p className="mt-2 text-sm leading-6 text-stone-500">
              你的第一部四格记忆漫画会出现在这里。
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {memories.slice(0, 3).map((memory) => (
              <MemoryCard key={memory.id} memory={memory} onOpen={openMemory} />
            ))}
          </div>
        )}
      </section>
    </Screen>
  );
}
