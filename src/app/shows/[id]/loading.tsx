import { AllSeriesLink } from "@/components/AllSeriesLink";
import { ShowDetailsSkeleton } from "@/components/ShowDetailsSkeleton";

export default function Loading() {
  return (
    <>
      <AllSeriesLink />
      <ShowDetailsSkeleton />
    </>
  );
}
