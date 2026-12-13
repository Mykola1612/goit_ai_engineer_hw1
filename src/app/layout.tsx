import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchForm } from "@/components/SearchForm";
import "./globals.css";

export const metadata: Metadata = {
  title: "SeriesPix",
  description: "Search TV series posters by title.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="scheme-light-dark">
      <body className="mx-auto flex min-h-dvh max-w-7xl flex-col bg-background px-4 text-foreground">
        <header className="py-6">
          <h1 className="text-3xl font-black tracking-tight">
            Series<span className="text-accent">Pix</span>
          </h1>
        </header>
        <Suspense>
          <SearchForm />
        </Suspense>
        <main className="flex-1">{children}</main>
        <footer className="py-8 text-sm">
          Data and images:{" "}
          <a
            href="https://www.tvmaze.com"
            className="text-accent underline underline-offset-4"
          >
            TVmaze
          </a>
          , licensed under{" "}
          <a
            href="https://creativecommons.org/licenses/by-sa/4.0/"
            className="text-accent underline underline-offset-4"
          >
            CC BY-SA 4.0
          </a>
        </footer>
      </body>
    </html>
  );
}
