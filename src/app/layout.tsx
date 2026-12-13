import type { Metadata } from "next";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { InlineScript } from "@/components/InlineScript";
import { SearchForm } from "@/components/SearchForm";
import { ThemeToggle } from "@/components/ThemeToggle";
import { THEME_SCRIPT } from "@/lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  title: "SeriesPix",
  description: "Search TV series posters by title.",
};

export default function RootLayout({ children, modal }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="scroll-fancy bg-background [scrollbar-gutter:stable] has-[dialog[open]]:[scrollbar-gutter:auto] scheme-light-dark has-[dialog[open]]:overflow-hidden has-[dialog[open]]:pr-(--page-scrollbar-width) data-[theme=dark]:scheme-dark data-[theme=light]:scheme-only-light"
      suppressHydrationWarning
    >
      <head>
        <InlineScript html={THEME_SCRIPT} />
      </head>
      <body className="mx-auto flex min-h-dvh max-w-7xl flex-col bg-background px-4 text-foreground">
        <header className="flex flex-wrap items-center justify-between gap-3 py-6">
          <h1 className="text-3xl font-black tracking-tight">
            Series<span className="text-accent">Pix</span>
          </h1>
          <ThemeToggle />
        </header>
        <Suspense>
          <SearchForm />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Footer />
        {modal}
      </body>
    </html>
  );
}
