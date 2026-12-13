export function ShowDetailsSkeleton() {
  return (
    <>
      <p role="status" className="sr-only">
        Loading TV series…
      </p>
      <div
        aria-hidden="true"
        className="flex flex-col gap-5 sm:flex-row sm:gap-8"
      >
        <div className="relative aspect-2/3 w-40 shrink-0 self-start overflow-hidden rounded-lg sm:w-56 md:w-72">
          <div className="absolute inset-0 animate-pulse bg-neutral-300 dark:bg-neutral-800" />
          <div className="absolute inset-0 grid place-items-center">
            <div className="size-10 animate-spin rounded-full border-4 border-neutral-400 border-t-accent dark:border-neutral-600 dark:border-t-accent" />
          </div>
        </div>
        <div className="grid grow animate-pulse content-start gap-4 *:rounded *:bg-neutral-300 dark:*:bg-neutral-800">
          <div className="h-9 w-2/3" />
          <div className="h-6 w-1/2" />
          <div className="h-12 w-1/3" />
          <div className="h-32" />
        </div>
      </div>
    </>
  );
}
