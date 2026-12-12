export function ImageCardSkeleton() {
  return (
    <li className="relative aspect-2/3 overflow-hidden rounded-lg">
      <div className="absolute inset-0 animate-pulse bg-neutral-300 dark:bg-neutral-800" />
      <div className="absolute inset-0 grid place-items-center">
        <div className="size-10 animate-spin rounded-full border-4 border-neutral-400 border-t-accent dark:border-neutral-600 dark:border-t-accent" />
      </div>
    </li>
  );
}
