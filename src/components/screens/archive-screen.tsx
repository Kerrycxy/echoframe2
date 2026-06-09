"use client";

import { useMemo } from "react";
import { Archive } from "lucide-react";

import { Screen } from "@/components/app/screen";
import { useEcho } from "@/components/app/echo-provider";
import { MemoryCard } from "@/components/memory/memory-card";
import { monthLabel } from "@/lib/echo-data";

export function ArchiveScreen() {
  const { memories, openMemory } = useEcho();
  const groups = useMemo(() => {
    const grouped = memories.reduce<Record<string, typeof memories>>((result, memory) => {
      const label = monthLabel(memory.createdAt);
      result[label] = [...(result[label] ?? []), memory];
      return result;
    }, {});

    return Object.entries(grouped);
  }, [memories]);

  return (
    <Screen>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-stone-500">
            档案
          </p>
          <h1 className="mt-1 font-serif text-4xl text-stone-900">记忆时间线</h1>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-stone-950 text-white">
          <Archive className="h-5 w-5" />
        </div>
      </div>

      {memories.length === 0 ? (
        <div className="mt-10 rounded-[28px] border border-dashed border-stone-300 bg-stone-100/60 p-7 text-center">
          <p className="font-serif text-3xl">还没有私人放映</p>
          <p className="mt-3 text-sm leading-6 text-stone-500">
            创作第一部记忆漫画后，它会住在这里。
          </p>
        </div>
      ) : (
        <div className="mt-8">
          <div className="relative pl-9">
            <div className="absolute bottom-4 left-[13px] top-2 w-px bg-gradient-to-b from-stone-300 via-stone-200 to-transparent" />
            {groups.map(([month, monthMemories]) => (
              <section key={month} className="relative pb-9 last:pb-2">
                <div className="absolute -left-9 top-1 flex h-7 w-7 items-center justify-center rounded-full border border-stone-200 bg-[#fbfaf7] shadow-[0_8px_24px_rgba(41,37,36,0.08)]">
                  <span className="h-2.5 w-2.5 rounded-full bg-stone-900" />
                </div>
                <div className="mb-4">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-stone-500">
                    {month}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-stone-400">
                    私人放映按时间存放，新的故事会浮在最前面。
                  </p>
                </div>

                <div className="space-y-4">
                {monthMemories.map((memory) => (
                  <MemoryCard
                    key={memory.id}
                    memory={memory}
                    timeline
                    onOpen={openMemory}
                  />
                ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}
    </Screen>
  );
}
