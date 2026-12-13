import Link from "next/link";

export function AllSeriesLink() {
  return (
    <Link
      href="/"
      className="mb-6 inline-block font-bold text-accent underline underline-offset-4 outline-offset-2 outline-accent focus-visible:outline-2"
    >
      All series
    </Link>
  );
}
