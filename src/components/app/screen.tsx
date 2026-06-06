import { cn } from "@/lib/utils";

export function Screen({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <section className={cn("px-5 pt-8", className)}>{children}</section>;
}
