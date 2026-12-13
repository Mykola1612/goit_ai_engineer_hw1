import Image from "next/image";
import { ShowLink } from "@/components/ShowLink";
import type { Show } from "@/lib/tvmaze";

type ImageCardProps = {
  show: Show;
  eager?: boolean;
};

export function ImageCard({ show, eager = false }: ImageCardProps) {
  const { id, name, image, genres } = show;
  const rating = show.rating.average;
  const hasGenres = genres.length > 0;

  return (
    <li>
      <ShowLink
        showId={id}
        className="group block aspect-2/3 rounded-lg text-white outline-offset-4 outline-accent focus-visible:outline-2"
      >
        <div className="relative size-full overflow-hidden bg-neutral-800 [clip-path:inset(0_round_var(--radius-lg))]">
          {image && (
            <Image
              src={image.original}
              alt={`${name} poster`}
              fill
              unoptimized
              loading={eager ? "eager" : "lazy"}
              className="object-cover"
            />
          )}

          <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 bg-linear-to-b from-black/90 via-black/65 to-transparent p-3 pb-12">
            <h2 className="min-w-0 text-sm leading-tight font-bold wrap-break-word md:text-lg md:leading-tight">
              {name}
            </h2>
            {rating !== null && (
              <p className="shrink-0 rounded bg-amber-400 px-1.5 py-0.5 text-xs font-bold text-black md:text-sm">
                <span aria-hidden="true">★ </span>
                <span className="sr-only">Rating: </span>
                {rating.toFixed(1)}
              </p>
            )}
          </div>

          {hasGenres && (
            <p className="absolute inset-x-0 bottom-0 translate-y-full bg-black/70 p-3 text-sm font-medium backdrop-blur-sm transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none md:p-4 md:text-base">
              {genres.join(", ")}
            </p>
          )}
        </div>
      </ShowLink>
    </li>
  );
}
