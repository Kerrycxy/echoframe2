"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Camera,
  Check,
  ImagePlus,
  Loader2,
  RefreshCcw,
  Save,
  Sparkles,
  Wand2,
} from "lucide-react";

import { Screen } from "@/components/app/screen";
import { useEcho } from "@/components/app/echo-provider";
import { DirectorModeSelector } from "@/components/create/director-mode-selector";
import { ComicCarousel } from "@/components/memory/comic-carousel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  type ComicPanel,
  type CreateStage,
  type DirectorMode,
  type Memory,
  type MemoryDraft,
  analyzeMemory,
  defaultDirector,
  generateComic,
} from "@/lib/echo-data";
import { analyzeMemoryWithAI, generateComicWithAI } from "@/lib/echo-api";
import { fileToDataUrl } from "@/lib/echo-api";
import { cn } from "@/lib/utils";

const readingLines = [
  "正在读取三张照片里的光线、物件与空间。",
  "正在寻找它们之间隐藏的情绪关联。",
  "正在把日常线索编织成超出现实的故事。",
];

export function CreateScreen() {
  const router = useRouter();
  const { addMemory } = useEcho();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [stage, setStage] = useState<CreateStage>("upload");
  const [files, setFiles] = useState<File[]>([]);
  const [photos, setPhotos] = useState<string[]>([]);
  const [draft, setDraft] = useState<MemoryDraft | null>(null);
  const [director, setDirector] = useState<DirectorMode>(defaultDirector);
  const [comic, setComic] = useState<ComicPanel[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const readingLine = useMemo(() => {
    return readingLines[Math.min(files.length, readingLines.length) - 1] ?? readingLines[0];
  }, [files.length]);

  const previewMemory = useMemo<Memory | undefined>(() => {
    if (!draft || !comic.length) return undefined;

    return {
      ...draft,
      id: "preview-memory",
      createdAt: new Date().toISOString(),
      director,
      photos,
      panels: comic,
      coverImage: comic.find((panel) => panel.imageUrl)?.imageUrl ?? photos[0],
    };
  }, [comic, director, draft, photos]);

  async function handleFiles(fileList: FileList | null) {
    if (!fileList?.length) return;

    const selectedFiles = Array.from(fileList);

    if (selectedFiles.length !== 3) {
      setError("请一次上传三张不同的照片，EchoFrame 会寻找它们之间的隐藏关联。");
      return;
    }

    const nextFiles = selectedFiles.slice(0, 3);
    const nextPhotos = nextFiles.map((file) => URL.createObjectURL(file));

    setFiles(nextFiles);
    setPhotos(nextPhotos);
    setDraft(null);
    setComic([]);
    setIsSaved(false);
    setError(null);
    setStage("reading");

    try {
      const nextDraft = await analyzeMemoryWithAI(nextFiles);
      setDraft(nextDraft);
      setStage("director");
    } catch (nextError) {
      setError(
        nextError instanceof Error
          ? nextError.message
          : "记忆分析失败",
      );
      setDraft(analyzeMemory(nextFiles));
      setStage("director");
    }
  }

  async function handleGenerate() {
    if (!draft) return;

    setIsGenerating(true);
    setComic([]);
    setError(null);
    setStage("comic");

    try {
      const panels = await generateComicWithAI({
        director,
        draft,
        files,
      });
      setComic(panels);
    } catch (nextError) {
      setError(
        nextError instanceof Error
          ? nextError.message
          : "漫画生成失败",
      );
      setComic(generateComic(draft, director));
    } finally {
      setIsGenerating(false);
    }
  }

  function handleDirectorChange(nextDirector: DirectorMode) {
    setDirector(nextDirector);
    if (draft && comic.length) {
      setComic(generateComic(draft, nextDirector));
    }
  }

  async function handleSave() {
    if (!draft || !comic.length) return;

    const storedPhotos = await Promise.all(files.slice(0, 3).map(fileToDataUrl));
    const memory: Memory = {
      ...draft,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      director,
      photos: storedPhotos,
      panels: comic,
      coverImage: comic.find((panel) => panel.imageUrl)?.imageUrl ?? storedPhotos[0],
    };

    addMemory(memory);
    setIsSaved(true);

    window.setTimeout(() => {
      router.push("/archive");
    }, 1200);
  }

  return (
    <Screen>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-stone-400">
            创作
          </p>
          <h1 className="mt-1 font-serif text-4xl">把三张照片变成一场电影</h1>
        </div>
        <Button
          aria-label="上传照片"
          size="icon"
          variant="secondary"
          onClick={() => fileInputRef.current?.click()}
        >
          <ImagePlus className="h-5 w-5" />
        </Button>
      </div>

      <input
        ref={fileInputRef}
        accept="image/*"
        className="hidden"
        multiple
        type="file"
        onChange={(event) => handleFiles(event.target.files)}
      />

      <UploadStudio
        photos={photos}
        stage={stage}
        onUpload={() => fileInputRef.current?.click()}
      />

      {stage === "reading" && <ReadingCard line={readingLine} />}
      {error && (
        <ErrorCard
          message={error}
          onUseMock={() => {
            if (!draft && files.length) {
              setDraft(analyzeMemory(files));
              setStage("director");
            }
            if (draft && !comic.length) {
              setComic(generateComic(draft, director));
              setStage("comic");
              setIsGenerating(false);
            }
            setError(null);
          }}
        />
      )}
      {draft && <MemoryReadCard draft={draft} />}
      {isSaved && <SavedCard />}

      {draft && (
        <>
          <DirectorModeSelector
            selected={director}
            onSelect={handleDirectorChange}
          />

          <Card className="mt-5 border-stone-900/10">
            <CardContent className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-stone-950 text-white">
                  <Wand2 className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold">导演提示</p>
                  <p className="mt-1 text-sm leading-6 text-stone-600">
                    {director.visualLanguage}。结尾会倾向于：{director.endingStyle}。
                  </p>
                </div>
              </div>
              <Button
                className="w-full"
                disabled={isGenerating}
                onClick={handleGenerate}
              >
                {isGenerating ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : comic.length ? (
                  <RefreshCcw className="h-4 w-4" />
                ) : (
                  <Sparkles className="h-4 w-4" />
                )}
                  {comic.length ? "重新生成漫画" : "生成四格漫画"}
              </Button>
            </CardContent>
          </Card>
        </>
      )}

      {(stage === "comic" || comic.length > 0) && (
        <section className="mt-9">
          {isGenerating ? (
            <div className="flex h-96 items-center justify-center rounded-[28px] bg-stone-950 text-white">
              <div className="text-center">
                <Loader2 className="mx-auto h-7 w-7 animate-spin" />
                <p className="mt-4 text-sm text-stone-300">
                  正在生成导演剪辑版四格漫画
                </p>
              </div>
            </div>
          ) : (
            comic.length > 0 && (
              <>
                <ComicCarousel memory={previewMemory} panels={comic} />
                <Button
                  className="mt-5 w-full"
                  disabled={isSaved}
                  onClick={handleSave}
                >
                  {isSaved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
                  {isSaved ? "已保存到档案" : "保存记忆"}
                </Button>
              </>
            )
          )}
        </section>
      )}
    </Screen>
  );
}

function UploadStudio({
  photos,
  stage,
  onUpload,
}: {
  photos: string[];
  stage: CreateStage;
  onUpload: () => void;
}) {
  return (
    <button
      aria-label="上传三张照片"
      className={cn(
        "mt-8 flex w-full flex-col rounded-[28px] border border-dashed border-stone-300 bg-stone-100/70 p-4 text-left transition hover:bg-stone-100",
        photos.length ? "min-h-72" : "min-h-72 items-center justify-center text-center",
      )}
      onClick={onUpload}
    >
      {photos.length > 0 ? (
        <>
          <div className="mb-4 flex items-center justify-between">
            <Badge>{stage === "reading" ? "分析中" : "三张线索"}</Badge>
            <span className="text-xs text-stone-500">{photos.length} 张照片</span>
          </div>
          <div className="grid w-full grid-cols-6 gap-2">
            {photos.map((photo, index) => (
              <div
                key={photo}
                className={cn(
                  "rounded-[18px] bg-cover bg-center shadow-inner",
                  index === 0
                    ? "col-span-6 h-40"
                    : "col-span-2 h-24",
                )}
                style={{ backgroundImage: `url(${photo})` }}
              />
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm">
            <Camera className="h-7 w-7 text-stone-500" />
          </div>
          <p className="font-serif text-3xl">上传三张不同照片</p>
          <p className="mt-3 max-w-64 text-sm leading-6 text-stone-500">
            AI 会寻找它们之间的隐藏关联，编织一个超出生活本身的故事。
          </p>
        </>
      )}
    </button>
  );
}

function SavedCard() {
  return (
    <Card className="mt-5 border-stone-900 bg-stone-950 text-white">
      <CardContent>
        <div className="flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-stone-950">
            <Check className="h-5 w-5" />
          </div>
          <div>
            <p className="font-medium">记忆已保存</p>
            <p className="mt-1 text-sm leading-6 text-stone-300">
              已收入你的私人电影档案。
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ErrorCard({
  message,
  onUseMock,
}: {
  message: string;
  onUseMock: () => void;
}) {
  return (
    <Card className="mt-5 border-amber-200 bg-amber-50">
      <CardContent>
        <p className="text-sm font-semibold text-stone-900">
          AI 生成需要注意
        </p>
        <p className="mt-2 text-sm leading-6 text-stone-600">{message}</p>
        <Button className="mt-4 w-full" variant="secondary" onClick={onUseMock}>
          使用本地示例继续
        </Button>
      </CardContent>
    </Card>
  );
}

function ReadingCard({ line }: { line: string }) {
  return (
    <Card className="mt-5 border-stone-900/10">
      <CardContent>
        <div className="flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-stone-950 text-white">
            <Loader2 className="h-5 w-5 animate-spin" />
          </div>
          <div>
            <p className="font-medium">正在读取三张照片</p>
            <p className="mt-1 text-sm leading-6 text-stone-500">{line}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function MemoryReadCard({ draft }: { draft: MemoryDraft }) {
  return (
    <Card className="mt-5">
      <CardContent>
        <div className="mb-4 flex items-center justify-between">
          <Badge>{draft.mood}</Badge>
          <Sparkles className="h-4 w-4 text-stone-400" />
        </div>
        <h2 className="font-serif text-3xl leading-8">{draft.title}</h2>
        <p className="mt-3 text-sm leading-6 text-stone-600">{draft.summary}</p>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-[18px] bg-stone-100 p-3">
            <p className="text-[10px] uppercase tracking-[0.14em] text-stone-400">
              关键细节
            </p>
            <p className="mt-2 text-xs leading-5 text-stone-600">
              {draft.keyDetail}
            </p>
          </div>
          <div className="rounded-[18px] bg-stone-100 p-3">
            <p className="text-[10px] uppercase tracking-[0.14em] text-stone-400">
              时间感
            </p>
            <p className="mt-2 text-xs leading-5 text-stone-600">
              {draft.timeFeeling}
            </p>
          </div>
        </div>
        <div className="mt-3 rounded-[18px] bg-stone-950 p-4 text-white">
          <p className="text-[10px] uppercase tracking-[0.14em] text-stone-400">
            照片关联
          </p>
          <p className="mt-2 text-sm leading-6">{draft.connection}</p>
        </div>
        <div className="mt-3 rounded-[18px] bg-stone-100 p-4">
          <p className="text-[10px] uppercase tracking-[0.14em] text-stone-400">
            超出生活的故事
          </p>
          <p className="mt-2 text-sm leading-6 text-stone-700">
            {draft.beyondLifeStory}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
