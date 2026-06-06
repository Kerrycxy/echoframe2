import type { Metadata } from "next";
import { AppShell } from "@/components/app/app-shell";
import { EchoProvider } from "@/components/app/echo-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "EchoFrame | AI 生活导演",
  description: "把三张日常照片转化成一段电影感四格记忆漫画。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <EchoProvider>
          <AppShell>{children}</AppShell>
        </EchoProvider>
      </body>
    </html>
  );
}
