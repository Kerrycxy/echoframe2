"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Archive, Home, Plus } from "lucide-react";

import { MemoryDetailOverlay } from "@/components/memory/memory-detail-overlay";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/create", label: "Create", icon: Plus },
  { href: "/archive", label: "Archive", icon: Archive },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <main className="min-h-screen bg-[#f4f0e8] text-stone-950">
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-[#fbfaf7] shadow-[0_0_90px_rgba(41,37,36,0.13)] md:my-6 md:min-h-[860px] md:rounded-[34px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1 pb-28"
            exit={{ opacity: 0, y: -10 }}
            initial={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </AnimatePresence>

        <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-md px-4 pb-4">
          <div className="grid grid-cols-3 gap-2 rounded-full border border-stone-200 bg-white/92 p-2 shadow-[0_20px_60px_rgba(41,37,36,0.16)] backdrop-blur-xl">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  className={cn(
                    "relative flex h-12 items-center justify-center gap-2 rounded-full text-xs font-medium text-stone-500 transition",
                    isActive && "text-stone-950",
                  )}
                  href={item.href}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-tab"
                      className="absolute inset-0 rounded-full bg-stone-100"
                      transition={{
                        type: "spring",
                        bounce: 0.18,
                        duration: 0.5,
                      }}
                    />
                  )}
                  <Icon className="relative h-4 w-4" />
                  <span className="relative">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        <MemoryDetailOverlay />
      </div>
    </main>
  );
}
