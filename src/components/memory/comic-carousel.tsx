"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { type ComicPanel } from "@/lib/echo-data";
import { cn } from "@/lib/utils";

export function ComicCarousel({
  panels,
  compact = false,
}: {
  panels: ComicPanel[];
  compact?: boolean;
}) {
  const [panelIndex, setPanelIndex] = useState(0);
  const panel = panels[panelIndex];

  if (!panel) return null;

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-serif text-2xl">Four-panel comic</h2>
        <span className="text-sm text-stone-500">
          {panelIndex + 1} / {panels.length}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.article
          key={panel.role}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          className={cn(
            "relative flex overflow-hidden rounded-[28px] bg-gradient-to-br p-5 text-white shadow-[0_24px_70px_rgba(28,25,23,0.22)]",
            compact ? "h-80" : "h-96",
            panel.palette,
          )}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          exit={{ opacity: 0, x: -24, scale: 0.98 }}
          initial={{ opacity: 0, x: 24, scale: 0.98 }}
          transition={{ duration: 0.26 }}
          onDragEnd={(_, info) => {
            if (info.offset.x < -70) {
              setPanelIndex((current) => Math.min(panels.length - 1, current + 1));
            }
            if (info.offset.x > 70) {
              setPanelIndex((current) => Math.max(0, current - 1));
            }
          }}
        >
          <div className="absolute inset-x-5 top-5 flex justify-between">
            <Badge className="bg-white/18 text-white backdrop-blur">
              {panel.label}
            </Badge>
            <div className="rounded-full bg-black/20 px-3 py-1 text-xs backdrop-blur">
              Panel {panelIndex + 1}
            </div>
          </div>
          <div className="absolute left-7 top-24 max-w-48 rounded-[22px] bg-white px-4 py-3 text-left text-sm font-medium leading-5 text-stone-950 shadow-xl">
            {panel.speech}
            <span className="absolute -bottom-2 left-8 h-5 w-5 rotate-45 bg-white" />
          </div>
          <p className="mt-auto max-w-72 pt-40 font-serif text-[1.65rem] leading-8 drop-shadow">
            {panel.caption}
          </p>
        </motion.article>
      </AnimatePresence>

      <div className="mt-4 flex items-center justify-between">
        <Button
          aria-label="Previous panel"
          disabled={panelIndex === 0}
          size="icon"
          variant="secondary"
          onClick={() => setPanelIndex((current) => Math.max(0, current - 1))}
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <div className="flex gap-2">
          {panels.map((item, index) => (
            <button
              key={item.role}
              aria-label={`Go to panel ${index + 1}`}
              className={cn(
                "h-2.5 rounded-full transition-all",
                index === panelIndex ? "w-8 bg-stone-950" : "w-2.5 bg-stone-300",
              )}
              onClick={() => setPanelIndex(index)}
            />
          ))}
        </div>
        <Button
          aria-label="Next panel"
          disabled={panelIndex === panels.length - 1}
          size="icon"
          variant="secondary"
          onClick={() =>
            setPanelIndex((current) => Math.min(panels.length - 1, current + 1))
          }
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
