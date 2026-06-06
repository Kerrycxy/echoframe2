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
    return memories.reduce<Record<string, typeof memories>>((result, memory) => {
      const label = monthLabel(memory.createdAt);
      result[label] = [...(result[label] ?? []), memory];
      return result;
    }, {});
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
        <div className="mt-8 space-y-9">
          {Object.entries(groups).map(([month, monthMemories]) => (
            <section key={month}>
              <div className="mb-4 flex items-center gap-3">
                <div className="h-px flex-1 bg-stone-200" />
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-stone-500">
                  {month}
                </p>
                <div className="h-px flex-1 bg-stone-200" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {monthMemories.map((memory) => (
                  <MemoryCard
                    key={memory.id}
                    memory={memory}
                    poster
                    onOpen={openMemory}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </Screen>
  );
}
