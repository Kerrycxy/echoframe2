"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Camera, Download, Play, Video, X } from "lucide-react";

import { useEcho } from "@/components/app/echo-provider";
import { ComicCarousel } from "@/components/memory/comic-carousel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { type Memory, formatDate } from "@/lib/echo-data";
import {
  type GeneratedMemoryVideo,
  generateMemoryVideos,
} from "@/lib/echo-api";
import { downloadAllComicPanels, downloadMemoryVideo } from "@/lib/download";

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
  const { closeMemory, selectedMemory, updateMemory } = useEcho();
  const [isSavingAll, setIsSavingAll] = useState(false);
  const [isSavingVideo, setIsSavingVideo] = useState(false);
  const [isGeneratingVideo, setIsGeneratingVideo] = useState(false);
  const [videoError, setVideoError] = useState<string | null>(null);

  const generatedVideo = selectedMemory?.video ?? null;

  return (
    <AnimatePresence>
      {selectedMemory && (
        <motion.div
          animate={{ opacity: 1 }}
          className="absolute inset-0 z-50 bg-stone-950/40 p-3 backdrop-blur-sm"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
        >
          <motion.article
            animate={{ y: 0, opacity: 1 }}
            className="mx-auto flex h-full w-full flex-col overflow-hidden rounded-[30px] bg-[#fbfaf7] shadow-2xl"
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

              <MemoryVideoStudio
                error={videoError}
                isGenerating={isGeneratingVideo}
                isSavingVideo={isSavingVideo}
                memory={selectedMemory}
                onGenerate={async () => {
                  setIsGeneratingVideo(true);
                  setVideoError(null);
                  try {
                    const video = await generateMemoryVideos(selectedMemory);
                    updateMemory({
                      ...selectedMemory,
                      video,
                    });
                  } catch (error) {
                    setVideoError(
                      error instanceof Error ? error.message : "视频生成失败",
                    );
                  } finally {
                    setIsGeneratingVideo(false);
                  }
                }}
                onSaveVideo={async () => {
                  if (!generatedVideo) return;

                  setIsSavingVideo(true);
                  try {
                    await downloadMemoryVideo(generatedVideo.videoUrl, selectedMemory);
                  } catch (error) {
                    setVideoError(
                      error instanceof Error ? error.message : "保存视频失败",
                    );
                  } finally {
                    setIsSavingVideo(false);
                  }
                }}
                video={generatedVideo}
              />
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MemoryVideoStudio({
  error,
  isGenerating,
  isSavingVideo,
  memory,
  onGenerate,
  onSaveVideo,
  video,
}: {
  error: string | null;
  isGenerating: boolean;
  isSavingVideo: boolean;
  memory: Memory;
  onGenerate: () => Promise<void>;
  onSaveVideo: () => Promise<void>;
  video: GeneratedMemoryVideo | null;
}) {
  return (
    <section className="mt-7 rounded-[26px] bg-stone-950 p-4 text-white">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-stone-500">
            记忆短片
          </p>
          <h3 className="mt-2 font-serif text-2xl leading-7">
            让四格漫画流动起来
          </h3>
          <p className="mt-2 text-sm leading-6 text-stone-400">
            使用当前四张漫画图生成一段 10 秒竖屏影像，保持同一导演风格。
          </p>
        </div>
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10">
          <Video className="h-5 w-5" />
        </div>
      </div>

      <Button
        className="mt-5 w-full bg-white text-stone-950 hover:bg-stone-100"
        disabled={isGenerating || Boolean(video)}
        onClick={onGenerate}
      >
        <Play className="h-4 w-4" />
        {isGenerating
          ? "正在生成记忆短片"
          : video
            ? "短片已生成"
            : "生成 10 秒记忆短片"}
      </Button>

      {isGenerating && (
        <div className="mt-4 space-y-2 text-xs leading-5 text-stone-400">
          <p>正在把四张漫画画面合成为一条叙事线。</p>
          <p>正在保持 {memory.director.name} 的镜头语言。</p>
          <p>视频生成通常需要数分钟，请保持页面打开。</p>
        </div>
      )}

      {error && (
        <div className="mt-4 rounded-[18px] bg-red-950/40 p-4 text-sm leading-6 text-red-100">
          <p>{error}</p>
          <p className="mt-2 text-xs leading-5 text-red-100/70">
            这通常不是画面或故事问题，而是视频服务的 key、额度或接口地址配置问题。
          </p>
        </div>
      )}

      {video && (
        <div className="mt-5 overflow-hidden rounded-[22px] bg-black">
          <video
            className="aspect-[9/16] w-full bg-black object-cover"
            controls
            playsInline
            preload="metadata"
            src={video.videoUrl}
          />
          <div className="flex items-center justify-between px-4 py-3 text-xs text-stone-400">
            <span>{video.label}</span>
            <span>{video.duration || 10} 秒</span>
          </div>
          <div className="px-3 pb-3">
            <Button
              className="w-full bg-white text-stone-950 hover:bg-stone-100"
              disabled={isSavingVideo}
              size="sm"
              onClick={onSaveVideo}
            >
              <Download className="h-4 w-4" />
              {isSavingVideo ? "正在保存短片" : "保存短片"}
            </Button>
          </div>
        </div>
      )}
    </section>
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
