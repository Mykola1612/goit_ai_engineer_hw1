import { Suspense } from "react";
import { ImageCard } from "@/components/ImageCard";
import { ImageGrid } from "@/components/ImageGrid";
import { NotFoundMessage } from "@/components/NotFoundMessage";
import { normalizeSearchQuery } from "@/lib/searchQuery";
import { getShows, searchShows } from "@/lib/tvmaze";
import Loading from "./loading";

const FIRST_ROW_COUNT = 4; 

async function Shows({ query }: { query: string }) {
  const shows = query === "" ? await getShows() : await searchShows(query);

  if (query !== "" && shows.length === 0) {
    return <NotFoundMessage query={query} />;
  }
 
  return (
    <ImageGrid>
      {shows.map((show, index) => (
        <ImageCard key={show.id} show={show} eager={index < FIRST_ROW_COUNT} />
      ))}
    </ImageGrid>
  );
}

export default async function Home({ searchParams }: PageProps<"/">) {
  const rawQuery = (await searchParams).query;
  const query = normalizeSearchQuery(
    (Array.isArray(rawQuery) ? rawQuery[0] : rawQuery) ?? "",
  );

  return (
    <Suspense key={query} fallback={<Loading />}>
      <Shows query={query} />
    </Suspense>
  );
}
