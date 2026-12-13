import type { CastMember, Season, ShowDetails } from "@/lib/tvmaze";

const ENTITIES: Record<string, string> = {
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&apos;": "'",
  "&nbsp;": " ",
  "&amp;": "&",
};

// A voice actor can have hundreds of roles in one series.
const ROLES_COUNT = 3;

function pluralize(count: number, noun: string): string {
  return `${count} ${noun}${count === 1 ? "" : "s"}`;
}

/** "2011–2019 · Ended", only the known part of it, or null. */
export function formatYearsAndStatus({
  premiered,
  ended,
  status,
}: Pick<ShowDetails, "premiered" | "ended" | "status">): string | null {
  const years = [premiered, ended]
    .filter((date) => date !== null)
    .map((date) => date.slice(0, 4));
  const parts = [[...new Set(years)].join("–"), status].filter(Boolean);
  return parts.length > 0 ? parts.join(" · ") : null;
}

/**
 * Counts only the seasons that have started: TVmaze also lists planned ones.
 * Some old seasons have no date, so every season before a started one counts.
 */
export function formatSeasons(seasons: Season[]): string | null {
  const today = new Date().toISOString().slice(0, 10);
  const lastStarted = seasons.findLast(
    ({ premiereDate }) => premiereDate !== null && premiereDate <= today,
  );
  const started = seasons.filter(
    ({ number }) => lastStarted && number <= lastStarted.number,
  );
  if (started.length === 0) {
    return null;
  }

  const seasonsText = pluralize(started.length, "season");
  if (started.some(({ episodeOrder }) => !episodeOrder)) {
    return seasonsText;
  }
  const episodes = started.reduce(
    (total, { episodeOrder }) => total + (episodeOrder ?? 0),
    0,
  );
  return `${seasonsText}, ${pluralize(episodes, "episode")}`;
}

function formatRoles(roles: string[]): string {
  const shown = roles.slice(0, ROLES_COUNT).join(", ");
  const hiddenCount = roles.length - ROLES_COUNT;
  return hiddenCount > 0 ? `${shown} and ${hiddenCount} more` : shown;
}

/** One line per person: TVmaze repeats a person for each of their roles. */
export function formatCast(cast: CastMember[], limit: number): string[] {
  const people = new Map<number, { name: string; roles: Set<string> }>();
  for (const { person, character } of cast) {
    const { name, roles } = people.get(person.id) ?? {
      name: person.name,
      roles: new Set<string>(),
    };
    if (character.name && character.name !== name) {
      roles.add(character.name);
    }
    people.set(person.id, { name, roles });
  }

  return [...people.values()]
    .slice(0, limit)
    .map(({ name, roles }) =>
      roles.size > 0 ? `${name} as ${formatRoles([...roles])}` : name,
    );
}

/** Turns the HTML summary from TVmaze into paragraphs of plain text. */
export function getSummaryParagraphs(summary: string | null): string[] {
  return (summary ?? "")
    .split(/<\/p>|<br\s*\/?>/i)
    .map((paragraph) =>
      paragraph
        .replace(/<[^>]*>/g, "")
        .replace(/&[a-z0-9#]+;/gi, (entity) => ENTITIES[entity] ?? entity)
        .trim(),
    )
    .filter((paragraph) => paragraph !== "");
}
