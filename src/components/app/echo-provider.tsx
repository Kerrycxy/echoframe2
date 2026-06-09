"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  type Memory,
  getStoredMemories,
  mergeWithSeedMemories,
  normalizeMemories,
  persistMemories,
} from "@/lib/echo-data";

type EchoContextValue = {
  memories: Memory[];
  selectedMemory: Memory | null;
  addMemory: (memory: Memory) => void;
  closeMemory: () => void;
  openMemory: (memory: Memory) => void;
  updateMemory: (memory: Memory) => void;
};

const EchoContext = createContext<EchoContextValue | null>(null);

export function EchoProvider({ children }: { children: React.ReactNode }) {
  const [memories, setMemories] = useState<Memory[]>(() => getStoredMemories());
  const [selectedMemoryId, setSelectedMemoryId] = useState<string | null>(null);
  const hasMounted = useRef(false);

  useEffect(() => {
    if (hasMounted.current) {
      persistMemories(memories);
    } else {
      hasMounted.current = true;
    }
  }, [memories]);

  useEffect(() => {
    let isActive = true;

    async function loadServerHistory() {
      try {
        const response = await fetch("/api/memory/history");
        if (!response.ok) return;

        const payload = (await response.json()) as { memories?: Memory[] };
        if (isActive && payload.memories?.length) {
          setMemories(mergeWithSeedMemories(normalizeMemories(payload.memories)));
        }
      } catch {
        // Browser storage remains the offline fallback for the MVP.
      }
    }

    void loadServerHistory();

    return () => {
      isActive = false;
    };
  }, []);

  const addMemory = useCallback((memory: Memory) => {
    setMemories((current) => [memory, ...current]);
    void fetch("/api/memory/history", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(memory),
    }).catch(() => undefined);
  }, []);

  const updateMemory = useCallback((memory: Memory) => {
    setMemories((current) =>
      current.map((item) => (item.id === memory.id ? memory : item)),
    );
    void fetch("/api/memory/history", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(memory),
    }).catch(() => undefined);
  }, []);

  const selectedMemory =
    memories.find((memory) => memory.id === selectedMemoryId) ?? null;

  const value = useMemo(
    () => ({
      memories,
      selectedMemory,
      addMemory,
      closeMemory: () => setSelectedMemoryId(null),
      openMemory: (memory: Memory) => setSelectedMemoryId(memory.id),
      updateMemory,
    }),
    [addMemory, memories, selectedMemory, updateMemory],
  );

  return <EchoContext.Provider value={value}>{children}</EchoContext.Provider>;
}

export function useEcho() {
  const context = useContext(EchoContext);

  if (!context) {
    throw new Error("useEcho must be used inside EchoProvider");
  }

  return context;
}
