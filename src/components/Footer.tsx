"use client";

import { useSelectedLayoutSegment } from "next/navigation";

export function Footer() {
  const isShowPage = useSelectedLayoutSegment() === "shows";

  return (
    <footer
      className={`py-8 text-sm ${isShowPage ? "text-right" : "text-center"}`}
    >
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
  );
}
