"use client";

import { ArrowUpRight, Clapperboard } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { type Memory, formatDate } from "@/lib/echo-data";
import { cn } from "@/lib/utils";

function coverStyle(memory: Memory) {
  const cover = memory.coverImage || memory.photos[0] || memory.director.posterGradient;
  const isGradient = cover.includes("gradient(");

  return {
    ...(isGradient ? { background: cover } : { backgroundImage: `url(${cover})` }),
    backgroundPosition: "center",
    backgroundSize: "cover",
  };
}

export function MemoryCard({
  memory,
  poster = false,
  timeline = false,
  onOpen,
}: {
  memory: Memory;
  poster?: boolean;
  timeline?: boolean;
  onOpen: (memory: Memory) => void;
}) {
  if (timeline) {
    return (
      <button
        className="group w-full rounded-[24px] border border-stone-200/80 bg-white/78 p-2 text-left shadow-[0_16px_44px_rgba(41,37,36,0.08)] backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:bg-white"
        onClick={() => onOpen(memory)}
      >
        <div className="grid grid-cols-[96px_1fr] gap-3">
          <div
            className="min-h-32 rounded-[18px] bg-stone-200 bg-cover bg-center"
            style={coverStyle(memory)}
          />
          <div className="flex min-w-0 flex-col justify-between py-1 pr-1">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-[10px] font-medium uppercase tracking-[0.13em] text-stone-500">
                  {memory.director.name}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-stone-400 transition group-hover:text-stone-900" />
              </div>
              <h3 className="mt-2 line-clamp-2 font-serif text-xl leading-6 text-stone-950">
                {memory.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-xs leading-5 text-stone-500">
                {memory.summary}
              </p>
            </div>
            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="rounded-full bg-stone-100 px-2.5 py-1 text-[10px] text-stone-600">
                {memory.mood}
              </span>
              <span className="text-[10px] text-stone-400">
                {formatDate(memory.createdAt)}
              </span>
            </div>
          </div>
        </div>
      </button>
    );
  }

  if (poster) {
    return (
      <button className="group text-left" onClick={() => onOpen(memory)}>
        <div
          className="relative h-56 overflow-hidden rounded-[22px] bg-cover bg-center p-3 shadow-[0_18px_50px_rgba(41,37,36,0.14)] transition duration-300 group-hover:-translate-y-1"
          style={coverStyle(memory)}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/5" />
          <div className="relative flex h-full flex-col justify-between text-white">
            <span className="w-fit rounded-full bg-white/18 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] backdrop-blur">
              {memory.director.name}
            </span>
            <div>
              <p className="text-xs text-white/70">{formatDate(memory.createdAt)}</p>
              <h3 className="mt-1 font-serif text-xl leading-6">{memory.title}</h3>
              <div className="mt-3 flex items-center justify-between gap-2">
                <p className="text-[11px] uppercase tracking-[0.14em] text-white/60">
                  {memory.mood}
                </p>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/18 px-2 py-1 text-[10px] font-medium uppercase tracking-[0.1em] text-white backdrop-blur">
                  查看
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>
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
        style={coverStyle(memory)}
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
          导演模式：{memory.director.name}
        </p>
      </div>
    </button>
  );
}
