import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found | SeriesPix",
};

export default function NotFound() {
  return (
    <div className="grid justify-items-center gap-4 py-24 text-center">
      <p className="text-7xl font-black tracking-tight text-accent">404</p>
      <h2 className="text-2xl font-bold">Page not found</h2>
      <p>This page does not exist or has been moved.</p>
      <Link
        href="/"
        className="rounded-lg bg-amber-400 px-5 py-2.5 font-bold text-black outline-offset-2 outline-accent hover:bg-amber-300 focus-visible:outline-2"
      >
        Go to home page
      </Link>
    </div>
  );
}
