"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Camera, Download, X } from "lucide-react";

import { useEcho } from "@/components/app/echo-provider";
import { ComicCarousel } from "@/components/memory/comic-carousel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { type Memory, formatDate } from "@/lib/echo-data";
import { downloadAllComicPanels } from "@/lib/download";

function coverStyle(memory: Memory) {
  const cover = memory.coverImage || memory.photos[0] || memory.director.posterGradient;
  const isGradient = cover.includes("gradient(");

  return {
    ...(isGradient ? { background: cover } : { backgroundImage: `url(${cover})` }),
    backgroundPosition: "center",
    backgroundSize: "cover",
  };
}

export function MemoryDetailOverlay() {
  const { closeMemory, selectedMemory } = useEcho();
  const [isSavingAll, setIsSavingAll] = useState(false);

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
              style={coverStyle(selectedMemory)}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <div className="relative flex justify-end">
                <Button
                  aria-label="关闭记忆详情"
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
                  {formatDate(selectedMemory.createdAt)} · 导演模式：
                  {selectedMemory.director.name}
                </p>
              </div>
            </div>

            <div className="overflow-y-auto px-5 py-6 pb-10">
              <p className="text-sm leading-6 text-stone-600">
                {selectedMemory.summary}
              </p>

              <div className="mt-5 rounded-[22px] bg-stone-950 p-5 text-white">
                <p className="text-xs uppercase tracking-[0.15em] text-stone-400">
                  为什么留下
                </p>
                <p className="mt-3 font-serif text-2xl leading-7">
                  {selectedMemory.whyItStayed}
                </p>
              </div>

              <div className="mt-5 rounded-[22px] bg-stone-100 p-5">
                <p className="text-xs uppercase tracking-[0.15em] text-stone-400">
                  照片关联
                </p>
                <p className="mt-3 text-sm leading-6 text-stone-700">
                  {selectedMemory.connection}
                </p>
              </div>

              <div className="mt-3 rounded-[22px] bg-white p-5 ring-1 ring-stone-200">
                <p className="text-xs uppercase tracking-[0.15em] text-stone-400">
                  超出生活的故事
                </p>
                <p className="mt-3 font-serif text-2xl leading-7 text-stone-900">
                  {selectedMemory.beyondLifeStory}
                </p>
              </div>

              <SourcePhotoStrip memory={selectedMemory} />

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-[20px] bg-stone-100 p-4">
                  <p className="text-xs uppercase tracking-[0.15em] text-stone-400">
                    关键细节
                  </p>
                  <p className="mt-2 text-sm leading-5 text-stone-700">
                    {selectedMemory.keyDetail}
                  </p>
                </div>
                <div className="rounded-[20px] bg-stone-100 p-4">
                  <p className="text-xs uppercase tracking-[0.15em] text-stone-400">
                    来源
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-sm text-stone-700">
                    <Camera className="h-4 w-4" />
                    {selectedMemory.sourcePhotoCount} 张照片
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <div className="mb-4 flex justify-end">
                  <Button
                    disabled={isSavingAll}
                    size="sm"
                    variant="secondary"
                    onClick={async () => {
                      setIsSavingAll(true);
                      try {
                        await downloadAllComicPanels(selectedMemory);
                      } catch (error) {
                        window.alert(
                          error instanceof Error ? error.message : "保存图片失败",
                        );
                      } finally {
                        setIsSavingAll(false);
                      }
                    }}
                  >
                    <Download className="h-4 w-4" />
                    {isSavingAll ? "正在保存" : "保存全部图片"}
                  </Button>
                </div>
                <ComicCarousel compact memory={selectedMemory} panels={selectedMemory.panels} />
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SourcePhotoStrip({ memory }: { memory: Memory }) {
  const labels = ["线索一", "线索二", "线索三"];
  const photos = getSourcePhotos(memory);

  return (
    <section className="mt-5 rounded-[24px] bg-stone-950 p-4 text-white">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.15em] text-stone-500">
            原始三张线索
          </p>
          <p className="mt-1 text-sm text-stone-300">
            AI 从这些生活证据里寻找同一个故事。
          </p>
        </div>
        <Camera className="h-4 w-4 text-stone-500" />
      </div>
      <div className="grid grid-cols-3 gap-2">
        {photos.slice(0, 3).map((photo, index) => (
          <div key={`${photo}-${index}`}>
            <div
              className="h-24 rounded-[16px] bg-stone-800 bg-cover bg-center"
              style={imageStyle(photo)}
            />
            <p className="mt-2 text-center text-[10px] tracking-[0.12em] text-stone-500">
              {labels[index]}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function getSourcePhotos(memory: Memory) {
  const validPhotos = memory.photos.filter(
    (photo) => !photo.startsWith("blob:") && !photo.includes("gradient("),
  );
  const panelImages = memory.panels
    .map((panel) => panel.imageUrl)
    .filter((imageUrl): imageUrl is string => Boolean(imageUrl));

  return [...validPhotos, ...panelImages, memory.coverImage, memory.director.posterGradient]
    .filter((source): source is string => Boolean(source))
    .slice(0, 3);
}

function imageStyle(source: string) {
  const isGradient = source.includes("gradient(");

  return isGradient
    ? { background: source }
    : { backgroundImage: `url(${source})` };
}
