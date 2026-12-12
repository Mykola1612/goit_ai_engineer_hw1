import type { ReactNode } from "react";

export function ImageGrid({ children }: { children: ReactNode }) {
  return (
    <ul className="grid grid-cols-2 gap-3 max-[270px]:grid-cols-1 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
      {children}
    </ul>
  );
}
