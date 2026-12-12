const REQUEST_TIMEOUT_MS = 10_000;
const RETRY_DELAY_MS = 2_000;
const TOO_MANY_REQUESTS = 429;

export const SHOWS_COUNT = 24;

export type Show = {
  id: number;
  name: string;
  genres: string[];
  rating: { average: number | null };
  image: { medium: string; original: string } | null;
};

function requestShows(apiUrl: string): Promise<Response> {
  return fetch(new URL("/shows?page=0", apiUrl), {
    cache: "no-store",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
}

export async function getShows(): Promise<Show[]> {
  const apiUrl = process.env.TVMAZE_API_URL;
  if (!apiUrl) {
    throw new Error(
      "TVMAZE_API_URL is not set. Add it to .env as described in README.md and restart the server.",
    );
  }

  let response = await requestShows(apiUrl);
  if (response.status === TOO_MANY_REQUESTS) {
    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
    response = await requestShows(apiUrl);
  }

  if (!response.ok) {
    throw new Error(`TVmaze request failed with status ${response.status}`);
  }

  const shows: Show[] = await response.json();
  return shows.slice(0, SHOWS_COUNT);
}
