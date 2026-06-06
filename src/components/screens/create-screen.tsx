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
import { cn } from "@/lib/utils";

const readingLines = [
  "Reading light, faces, and accidental composition.",
  "Finding the emotional pressure of the memory.",
  "Preparing a director's cut from ordinary evidence.",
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

  const readingLine = useMemo(() => {
    return readingLines[Math.min(files.length, readingLines.length) - 1] ?? readingLines[0];
  }, [files.length]);

  function handleFiles(fileList: FileList | null) {
    if (!fileList?.length) return;

    const nextFiles = Array.from(fileList).slice(0, 6);
    const nextPhotos = nextFiles.map((file) => URL.createObjectURL(file));

    setFiles(nextFiles);
    setPhotos(nextPhotos);
    setDraft(null);
    setComic([]);
    setIsSaved(false);
    setStage("reading");

    window.setTimeout(() => {
      setDraft(analyzeMemory(nextFiles));
      setStage("director");
    }, 1050);
  }

  function handleGenerate() {
    if (!draft) return;

    setIsGenerating(true);
    setComic([]);
    setStage("comic");

    window.setTimeout(() => {
      setComic(generateComic(draft, director));
      setIsGenerating(false);
    }, 950);
  }

  function handleDirectorChange(nextDirector: DirectorMode) {
    setDirector(nextDirector);
    if (draft && comic.length) {
      setComic(generateComic(draft, nextDirector));
    }
  }

  function handleSave() {
    if (!draft || !comic.length) return;

    const memory: Memory = {
      ...draft,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      director,
      photos,
      panels: comic,
    };

    addMemory(memory);
    setIsSaved(true);

    window.setTimeout(() => {
      router.push("/archive");
    }, 650);
  }

  return (
    <Screen>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-stone-400">
            Create
          </p>
          <h1 className="mt-1 font-serif text-4xl">Direct a memory</h1>
        </div>
        <Button
          aria-label="Upload photos"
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
      {draft && <MemoryReadCard draft={draft} />}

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
                  <p className="text-sm font-semibold">Director&apos;s note</p>
                  <p className="mt-1 text-sm leading-6 text-stone-600">
                    {director.visualLanguage}. The ending will lean toward{" "}
                    {director.endingStyle.toLowerCase()}.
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
                {comic.length ? "Regenerate comic" : "Generate comic"}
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
                  Storyboarding the director&apos;s cut
                </p>
              </div>
            </div>
          ) : (
            comic.length > 0 && (
              <>
                <ComicCarousel panels={comic} />
                <Button
                  className="mt-5 w-full"
                  disabled={isSaved}
                  onClick={handleSave}
                >
                  {isSaved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
                  {isSaved ? "Saved to archive" : "Save memory"}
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
      aria-label="Upload daily photos"
      className={cn(
        "mt-8 flex w-full flex-col rounded-[28px] border border-dashed border-stone-300 bg-stone-100/70 p-4 text-left transition hover:bg-stone-100",
        photos.length ? "min-h-72" : "min-h-72 items-center justify-center text-center",
      )}
      onClick={onUpload}
    >
      {photos.length > 0 ? (
        <>
          <div className="mb-4 flex items-center justify-between">
            <Badge>{stage === "reading" ? "Reading" : "Source reel"}</Badge>
            <span className="text-xs text-stone-500">{photos.length} photos</span>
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
          <p className="font-serif text-3xl">Upload daily photos</p>
          <p className="mt-3 max-w-64 text-sm leading-6 text-stone-500">
            Choose 1-6 images. EchoFrame will read the memory before you choose
            how to direct it.
          </p>
        </>
      )}
    </button>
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
            <p className="font-medium">Reading the memory</p>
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
              Key detail
            </p>
            <p className="mt-2 text-xs leading-5 text-stone-600">
              {draft.keyDetail}
            </p>
          </div>
          <div className="rounded-[18px] bg-stone-100 p-3">
            <p className="text-[10px] uppercase tracking-[0.14em] text-stone-400">
              Time feeling
            </p>
            <p className="mt-2 text-xs leading-5 text-stone-600">
              {draft.timeFeeling}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
