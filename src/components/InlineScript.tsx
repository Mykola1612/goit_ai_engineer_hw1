"use client";

/**
 * A script that runs while the browser parses the server HTML. React warns
 * about scripts rendered in the browser, so there it gets an inert type.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
