export function NotFoundMessage({ query }: { query: string }) {
  return (
    <div
      role="status"
      className="grid justify-items-center gap-4 py-24 text-center"
    >
      <h2 className="text-2xl font-bold">Not found</h2>
      <p className="max-w-full wrap-break-word">
        Nothing was found for “{query}”. Check the spelling or try another
        title.
      </p>
    </div>
  );
}
