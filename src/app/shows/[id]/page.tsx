import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AllSeriesLink } from "@/components/AllSeriesLink";
import { ShowDetails } from "@/components/ShowDetails";
import { getShowDetails } from "@/lib/tvmaze";

type ShowPageProps = PageProps<"/shows/[id]">;

export async function generateMetadata({
  params,
}: ShowPageProps): Promise<Metadata> {
  const show = await getShowDetails((await params).id);
  return show ? { title: `${show.name} | SeriesPix` } : {};
}

export default async function ShowPage({ params }: ShowPageProps) {
  const show = await getShowDetails((await params).id);
  if (!show) {
    notFound();
  }

  return (
    <>
      <AllSeriesLink />
      <ShowDetails show={show} />
    </>
  );
}
