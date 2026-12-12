import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SeriesPix",
  description: "Search TV series posters by title.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="scheme-light-dark">
      <body>{children}</body>
    </html>
  );
}
