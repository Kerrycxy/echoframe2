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
  persistMemories,
} from "@/lib/echo-data";

type EchoContextValue = {
  memories: Memory[];
  selectedMemory: Memory | null;
  addMemory: (memory: Memory) => void;
  closeMemory: () => void;
  openMemory: (memory: Memory) => void;
};

const EchoContext = createContext<EchoContextValue | null>(null);

export function EchoProvider({ children }: { children: React.ReactNode }) {
  const [memories, setMemories] = useState<Memory[]>(() => getStoredMemories());
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const hasMounted = useRef(false);

  useEffect(() => {
    if (hasMounted.current) {
      persistMemories(memories);
    } else {
      hasMounted.current = true;
    }
  }, [memories]);

  const addMemory = useCallback((memory: Memory) => {
    setMemories((current) => [memory, ...current]);
  }, []);

  const value = useMemo(
    () => ({
      memories,
      selectedMemory,
      addMemory,
      closeMemory: () => setSelectedMemory(null),
      openMemory: setSelectedMemory,
    }),
    [addMemory, memories, selectedMemory],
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
