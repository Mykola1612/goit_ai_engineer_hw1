"use client";

import type { ComponentProps } from "react";
import ErrorPage from "@/app/error";
import { AllSeriesLink } from "@/components/AllSeriesLink";

// This page has no search, so without the link there is no way to the catalog.
export default function ShowErrorPage(props: ComponentProps<typeof ErrorPage>) {
  return (
    <>
      <AllSeriesLink />
      <ErrorPage {...props} />
    </>
  );
}
