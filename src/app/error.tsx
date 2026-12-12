"use client";

import { useEffect } from "react";

type ErrorPageProps = {
  error: unknown;
  retry: () => void;
};

export default function ErrorPage({ error, retry }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="grid justify-items-center gap-4 py-24">
      <h2 className="text-2xl font-bold">Could not load the TV series</h2>
      <p>TVmaze did not respond as expected. Please try again.</p>
      <button
        type="button"
        onClick={() => retry()}
        className="cursor-pointer rounded-lg bg-amber-400 px-5 py-2.5 font-bold text-black hover:bg-amber-300"
      >
        Try again
      </button>
    </div>
  );
}
