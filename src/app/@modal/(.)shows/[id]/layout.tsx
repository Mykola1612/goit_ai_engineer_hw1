import type { ReactNode } from "react";
import { Modal } from "@/components/Modal";

export default function ShowModalLayout({ children }: { children: ReactNode }) {
  return <Modal>{children}</Modal>;
}
