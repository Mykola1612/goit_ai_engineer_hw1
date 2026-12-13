import { cache } from "react";

const REQUEST_TIMEOUT_MS = 10_000;
const RETRY_DELAY_MS = 2_000;
const TOO_MANY_REQUESTS = 429;
const NOT_FOUND = 404;

export const SHOWS_COUNT = 24;

export type Show = {
  id: number;
  name: string;
  genres: string[];
  rating: { average: number | null };
  image: { medium: string; original: string } | null;
};

export type Season = {
  number: number;
  episodeOrder: number | null;
  premiereDate: string | null;
};

export type CastMember = {
  person: { id: number; name: string };
  character: { name: string | null };
};

export type ShowDetails = Show & {
  status: string | null;
  premiered: string | null;
  ended: string | null;
  summary: string | null;
  _embedded: { seasons: Season[]; cast: CastMember[] };
};

class TvmazeError extends Error {
  constructor(readonly status: number) {
    super(`TVmaze request failed with status ${status}`);
  }
}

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
    throw new TvmazeError(response.status);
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

/**
 * Null when there is no such show. The id comes from the address, so it can be
 * any text. Cached for one request: the page and its metadata both need it.
 */
export const getShowDetails = cache(
  async (id: string): Promise<ShowDetails | null> => {
    if (!/^[1-9]\d{0,8}$/.test(id)) {
      return null;
    }

    try {
      return await fetchFromTvmaze<ShowDetails>(
        `/shows/${id}?embed[]=seasons&embed[]=cast`,
      );
    } catch (error) {
      if (error instanceof TvmazeError && error.status === NOT_FOUND) {
        return null;
      }
      throw error;
    }
  },
);
