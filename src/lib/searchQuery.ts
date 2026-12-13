export const MAX_QUERY_LENGTH = 100;

function cleanUp(value: string): string {
  return value.normalize("NFC").trim().replace(/\s+/g, " ");
}

export function isSearchQueryTooLong(value: string): boolean {
  return cleanUp(value).length > MAX_QUERY_LENGTH;
}

export function normalizeSearchQuery(value: string): string {
  return cleanUp(value).slice(0, MAX_QUERY_LENGTH).trimEnd();
}
