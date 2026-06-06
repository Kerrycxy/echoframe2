"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { type ComicPanel, type Memory } from "@/lib/echo-data";
import { downloadComicPanel } from "@/lib/download";
import { cn } from "@/lib/utils";

export function ComicCarousel({
  panels,
  compact = false,
  memory,
}: {
  panels: ComicPanel[];
  compact?: boolean;
  memory?: Memory;
}) {
  const [panelIndex, setPanelIndex] = useState(0);
  const [isSavingPanel, setIsSavingPanel] = useState(false);
  const panel = panels[panelIndex];

  if (!panel) return null;

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-serif text-2xl">四格漫画</h2>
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
            !panel.imageUrl && panel.palette,
          )}
          style={
            panel.imageUrl
              ? {
                  backgroundImage: `url(${panel.imageUrl})`,
                  backgroundPosition: "center",
                  backgroundSize: "cover",
                }
              : undefined
          }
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
          {panel.imageUrl && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/20" />
          )}
          <div className="absolute inset-x-5 top-5 flex justify-between">
            <Badge className="bg-white/18 text-white backdrop-blur">
              {panel.label}
            </Badge>
            <div className="flex items-center gap-2">
              <div className="rounded-full bg-black/20 px-3 py-1 text-xs backdrop-blur">
                第 {panelIndex + 1} 格
              </div>
              {memory && (
                <button
                  aria-label={isSavingPanel ? "正在保存当前漫画图片" : "保存当前漫画图片"}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-black/25 text-white backdrop-blur transition hover:bg-black/40"
                  disabled={isSavingPanel}
                  onClick={async (event) => {
                    event.stopPropagation();
                    setIsSavingPanel(true);
                    try {
                      await downloadComicPanel(panel, memory);
                    } catch (error) {
                      window.alert(
                        error instanceof Error ? error.message : "保存图片失败",
                      );
                    } finally {
                      setIsSavingPanel(false);
                    }
                  }}
                >
                  <Download className="h-4 w-4" />
                </button>
              )}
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
          aria-label="上一格"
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
              aria-label={`跳到第 ${index + 1} 格`}
              className={cn(
                "h-2.5 rounded-full transition-all",
                index === panelIndex ? "w-8 bg-stone-950" : "w-2.5 bg-stone-300",
              )}
              onClick={() => setPanelIndex(index)}
            />
          ))}
        </div>
        <Button
          aria-label="下一格"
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
