import { ImageCard } from "@/components/ImageCard";
import { ImageGrid } from "@/components/ImageGrid";
import { getShows } from "@/lib/tvmaze";

const FIRST_ROW_COUNT = 4;

export default async function Home() {
  const shows = await getShows();

  return (
    <ImageGrid>
      {shows.map((show, index) => (
        <ImageCard key={show.id} show={show} eager={index < FIRST_ROW_COUNT} />
      ))}
    </ImageGrid>
  );
}
