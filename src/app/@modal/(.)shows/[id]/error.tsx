"use client";

import { useEffect } from "react";

// There is no "Try again" here: a retry also reloads the page under the modal,
// and while TVmaze is down its loaded posters would turn into an error.
export default function ShowModalError({ error }: { error: unknown }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="grid justify-items-center gap-4 py-24">
      <h2 className="text-2xl font-bold">Could not load the TV series</h2>
      <p>
        TVmaze did not respond as expected. Close this window and open the
        series again.
      </p>
    </div>
  );
}
