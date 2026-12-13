import { ImageCardSkeleton } from "@/components/ImageCardSkeleton";
import { ImageGrid } from "@/components/ImageGrid";
import { SHOWS_COUNT } from "@/lib/tvmaze";

export default function Loading() {
  return (
    <>
      <p role="status" className="sr-only">
        Loading TV series…
      </p>
      <div aria-hidden="true">
        <ImageGrid>
          {Array.from({ length: SHOWS_COUNT }, (_, index) => (
            <ImageCardSkeleton key={index} />
          ))}
        </ImageGrid>
      </div>
    </>
  );
}
