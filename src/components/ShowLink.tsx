"use client";

import Link from "next/link";
import { type ReactNode, useSyncExternalStore } from "react";

const PHONE_QUERY = "(max-width: 375px)";

function subscribeToScreenWidth(onChange: () => void) {
  const query = window.matchMedia(PHONE_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function useIsPhone(): boolean {
  return useSyncExternalStore(
    subscribeToScreenWidth,
    () => window.matchMedia(PHONE_QUERY).matches,
    () => false,
  );
}

type ShowLinkProps = {
  showId: number;
  className?: string;
  children: ReactNode;
};

/** Opens a series in the modal, or on its own page on a phone. */
export function ShowLink({ showId, className, children }: ShowLinkProps) {
  const isPhone = useIsPhone();

  // Next.js leaves links with a target to the browser. "_top" is still the same
  // tab, but a full page load skips the route that shows the modal.
  return (
    <Link
      href={`/shows/${showId}`}
      scroll={false}
      target={isPhone ? "_top" : undefined}
      className={className}
    >
      {children}
    </Link>
  );
}
