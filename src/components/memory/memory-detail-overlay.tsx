"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Camera, X } from "lucide-react";

import { useEcho } from "@/components/app/echo-provider";
import { ComicCarousel } from "@/components/memory/comic-carousel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/echo-data";

export function MemoryDetailOverlay() {
  const { closeMemory, selectedMemory } = useEcho();

  return (
    <AnimatePresence>
      {selectedMemory && (
        <motion.div
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 bg-stone-950/40 p-3 backdrop-blur-sm"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
        >
          <motion.article
            animate={{ y: 0, opacity: 1 }}
            className="mx-auto flex max-h-[calc(100vh-24px)] w-full max-w-md flex-col overflow-hidden rounded-[30px] bg-[#fbfaf7] shadow-2xl"
            exit={{ y: 24, opacity: 0 }}
            initial={{ y: 32, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <div
              className="relative min-h-72 p-5 text-white"
              style={{
                background:
                  selectedMemory.photos[0] || selectedMemory.director.posterGradient,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <div className="relative flex justify-end">
                <Button
                  aria-label="Close memory detail"
                  size="icon"
                  variant="secondary"
                  onClick={closeMemory}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <div className="relative mt-20">
                <Badge className="bg-white/18 text-white backdrop-blur">
                  {selectedMemory.mood}
                </Badge>
                <h2 className="mt-3 font-serif text-3xl leading-9">
                  {selectedMemory.title}
                </h2>
                <p className="mt-3 flex items-center gap-2 text-sm text-white/75">
                  <CalendarDays className="h-4 w-4" />
                  {formatDate(selectedMemory.createdAt)} · Directed as{" "}
                  {selectedMemory.director.name}
                </p>
              </div>
            </div>

            <div className="overflow-y-auto px-5 py-6 pb-10">
              <p className="text-sm leading-6 text-stone-600">
                {selectedMemory.summary}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-[20px] bg-stone-100 p-4">
                  <p className="text-xs uppercase tracking-[0.15em] text-stone-400">
                    Key detail
                  </p>
                  <p className="mt-2 text-sm leading-5 text-stone-700">
                    {selectedMemory.keyDetail}
                  </p>
                </div>
                <div className="rounded-[20px] bg-stone-100 p-4">
                  <p className="text-xs uppercase tracking-[0.15em] text-stone-400">
                    Source
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-sm text-stone-700">
                    <Camera className="h-4 w-4" />
                    {selectedMemory.sourcePhotoCount} photos
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <ComicCarousel compact panels={selectedMemory.panels} />
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
