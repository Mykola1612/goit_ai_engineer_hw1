import Image from "next/image";
import {
  formatCast,
  formatSeasons,
  formatYearsAndStatus,
  getSummaryParagraphs,
} from "@/lib/showFormat";
import type { ShowDetails as ShowDetailsData } from "@/lib/tvmaze";

const CAST_COUNT = 5;

export function ShowDetails({ show }: { show: ShowDetailsData }) {
  const { name, image, genres } = show;
  const rating = show.rating.average;
  const yearsAndStatus = formatYearsAndStatus(show);
  const seasons = formatSeasons(show._embedded.seasons);
  const cast = formatCast(show._embedded.cast, CAST_COUNT);
  const paragraphs = getSummaryParagraphs(show.summary);

  return (
    <article className="flex flex-col gap-5 sm:flex-row sm:gap-8">
      {image && (
        <div className="relative aspect-2/3 w-40 shrink-0 self-start overflow-hidden rounded-lg bg-neutral-800 sm:w-56 md:w-72">
          <Image
            src={image.original}
            alt={`${name} poster`}
            fill
            unoptimized
            loading="eager"
            className="object-cover"
          />
        </div>
      )}

      <div className="grid min-w-0 grow content-start gap-4 wrap-break-word">
        <h2 className="text-2xl leading-tight font-black tracking-tight md:text-3xl">
          {name}
        </h2>
        {(rating !== null || yearsAndStatus) && (
          <div className="flex flex-wrap items-center gap-3 font-medium">
            {rating !== null && (
              <p className="rounded bg-amber-400 px-2 py-0.5 font-bold text-black">
                <span aria-hidden="true">★ </span>
                <span className="sr-only">Rating: </span>
                {rating.toFixed(1)}
              </p>
            )}
            {yearsAndStatus && <p>{yearsAndStatus}</p>}
          </div>
        )}
        {genres.length > 0 && (
          <section>
            <h3 className="font-bold text-accent">Genres</h3>
            <p>{genres.join(", ")}</p>
          </section>
        )}
        {seasons && (
          <section>
            <h3 className="font-bold text-accent">Seasons</h3>
            <p>{seasons}</p>
          </section>
        )}
        {paragraphs.length > 0 && (
          <section>
            <h3 className="font-bold text-accent">Description</h3>
            <div className="grid gap-2">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </section>
        )}
        {cast.length > 0 && (
          <section>
            <h3 className="font-bold text-accent">Cast</h3>
            <ul>
              {cast.map((member, index) => (
                <li key={index}>{member}</li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </article>
  );
}
