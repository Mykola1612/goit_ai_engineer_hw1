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

function request(path: string, apiUrl: string): Promise<Response> {
  return fetch(new URL(path, apiUrl), {
    cache: "no-store",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
}

async function fetchFromTvmaze<T>(path: string): Promise<T> {
  const apiUrl = process.env.TVMAZE_API_URL;
  if (!apiUrl) {
    throw new Error(
      "TVMAZE_API_URL is not set. Add it to .env as described in README.md and restart the server.",
    );
  }

  let response = await request(path, apiUrl);
  if (response.status === TOO_MANY_REQUESTS) {
    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
    response = await request(path, apiUrl);
  }

  if (!response.ok) {
    throw new Error(`TVmaze request failed with status ${response.status}`);
  }

  return response.json();
}

export async function getShows(): Promise<Show[]> {
  const shows = await fetchFromTvmaze<Show[]>("/shows?page=0");
  return shows.slice(0, SHOWS_COUNT);
}

export async function searchShows(query: string): Promise<Show[]> {
  const params = new URLSearchParams({ q: query });
  const results = await fetchFromTvmaze<{ show: Show }[]>(
    `/search/shows?${params}`,
  );
  return results.map(({ show }) => show);
}
