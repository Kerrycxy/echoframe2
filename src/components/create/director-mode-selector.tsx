"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Clapperboard } from "lucide-react";

import { type DirectorMode, directorModes } from "@/lib/echo-data";
import { cn } from "@/lib/utils";

const recommendedModeIds = [
  "life-documentary",
  "future-self",
  "wong-kar-wai",
];

export function DirectorModeSelector({
  selected,
  onSelect,
}: {
  selected: DirectorMode;
  onSelect: (mode: DirectorMode) => void;
}) {
  const [showMore, setShowMore] = useState(false);
  const visibleModes = useMemo(() => {
    if (showMore) return directorModes;

    return directorModes.filter((mode) =>
      recommendedModeIds.includes(mode.id),
    );
  }, [showMore]);

  return (
    <section className="mt-8">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-stone-400">
            导演模式
          </p>
          <h2 className="mt-1 font-serif text-2xl">推荐叙事方向</h2>
        </div>
        <Clapperboard className="h-5 w-5 text-stone-400" />
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {visibleModes.map((mode) => {
          const isSelected = selected.id === mode.id;

          return (
            <button
              key={mode.id}
              className={cn(
                "relative min-w-56 overflow-hidden rounded-[24px] border bg-white p-4 text-left shadow-sm transition",
                isSelected ? "border-stone-950" : "border-stone-200 text-stone-600",
              )}
              onClick={() => onSelect(mode)}
            >
              {isSelected && (
                <motion.span
                  layoutId="director-mode"
                  className="absolute inset-0 bg-stone-100/70"
                  transition={{ type: "spring", bounce: 0.18, duration: 0.5 }}
                />
              )}
              <span
                className="relative mb-4 block h-1.5 w-16 rounded-full"
                style={{ backgroundColor: mode.accent }}
              />
              <p className="relative text-sm font-semibold">{mode.name}</p>
              <p className="relative mt-2 text-xs leading-5 text-stone-500">
                {mode.tone}
              </p>
              <p className="relative mt-3 text-[11px] uppercase tracking-[0.14em] text-stone-400">
                {mode.endingStyle}
              </p>
            </button>
          );
        })}
      </div>

      <button
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-3 text-sm font-medium text-stone-700 shadow-sm transition hover:bg-stone-50"
        onClick={() => setShowMore((current) => !current)}
      >
        <ChevronDown
          className={cn(
            "h-4 w-4 transition",
            showMore && "rotate-180",
          )}
        />
        {showMore ? "只看推荐" : "更多导演风格"}
      </button>
    </section>
  );
}
