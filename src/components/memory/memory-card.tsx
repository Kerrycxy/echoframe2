"use client";

import { Clapperboard } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { type Memory, formatDate } from "@/lib/echo-data";
import { cn } from "@/lib/utils";

export function MemoryCard({
  memory,
  poster = false,
  onOpen,
}: {
  memory: Memory;
  poster?: boolean;
  onOpen: (memory: Memory) => void;
}) {
  if (poster) {
    return (
      <button className="group text-left" onClick={() => onOpen(memory)}>
        <div
          className="relative h-56 overflow-hidden rounded-[22px] bg-cover bg-center p-3 shadow-[0_18px_50px_rgba(41,37,36,0.14)] transition duration-300 group-hover:-translate-y-1"
          style={{ background: memory.photos[0] || memory.director.posterGradient }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/5" />
          <div className="relative flex h-full flex-col justify-between text-white">
            <span className="w-fit rounded-full bg-white/18 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] backdrop-blur">
              {memory.director.name}
            </span>
            <div>
              <p className="text-xs text-white/70">{formatDate(memory.createdAt)}</p>
              <h3 className="mt-1 font-serif text-xl leading-6">{memory.title}</h3>
              <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-white/60">
                {memory.mood}
              </p>
            </div>
          </div>
        </div>
      </button>
    );
  }

  return (
    <button
      className="w-full overflow-hidden rounded-[28px] bg-stone-950 text-left text-white shadow-[0_20px_60px_rgba(28,25,23,0.16)] transition duration-300 hover:-translate-y-1"
      onClick={() => onOpen(memory)}
    >
      <div
        className="min-h-48 p-5"
        style={{ background: memory.photos[0] || memory.director.posterGradient }}
      >
        <div className="flex items-center justify-between">
          <Badge className="bg-white/18 text-white backdrop-blur">{memory.mood}</Badge>
          <span className="rounded-full bg-black/20 px-3 py-1 text-xs backdrop-blur">
            {formatDate(memory.createdAt)}
          </span>
        </div>
      </div>
      <div className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-2xl leading-7">{memory.title}</h3>
          <Clapperboard className="mt-1 h-5 w-5 shrink-0 text-stone-300" />
        </div>
        <p className="text-sm leading-6 text-stone-300">{memory.summary}</p>
        <p
          className={cn(
            "text-xs uppercase tracking-[0.16em]",
            "text-stone-400",
          )}
        >
          Directed as {memory.director.name}
        </p>
      </div>
    </button>
  );
}
