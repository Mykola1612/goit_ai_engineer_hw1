import { notFound } from "next/navigation";
import { ShowDetails } from "@/components/ShowDetails";
import { getShowDetails } from "@/lib/tvmaze";

type ShowModalPageProps = { params: Promise<{ id: string }> };

export default async function ShowModalPage({ params }: ShowModalPageProps) {
  const show = await getShowDetails((await params).id);
  if (!show) {
    notFound();
  }

  return <ShowDetails show={show} />;
}
