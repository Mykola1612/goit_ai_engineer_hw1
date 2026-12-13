"use client";

import { useRouter } from "next/navigation";
import {
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  useEffect,
  useRef,
} from "react";

// The second click of a double click on a poster lands on the new dialog.
const DOUBLE_CLICK_MS = 500;

/** A dialog that has its own address: closing it goes one step back. */
export function Modal({ children }: { children: ReactNode }) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isClosedRef = useRef(false);
  const isPressedOnOverlayRef = useRef(false);
  const openedAtRef = useRef(0);

  useEffect(() => {
    if (dialogRef.current?.open) {
      return;
    }
    // The open dialog hides the scrollbar of the page. The layout keeps its
    // place empty, so the page does not move.
    const { style, clientWidth } = document.documentElement;
    style.setProperty(
      "--page-scrollbar-width",
      `${window.innerWidth - clientWidth}px`,
    );
    dialogRef.current?.showModal();
    openedAtRef.current = performance.now();
  }, []);

  function isDoubleClick() {
    return performance.now() - openedAtRef.current < DOUBLE_CLICK_MS;
  }

  // A press of a key on the cross has no click count and always works.
  function handleCrossClick(event: MouseEvent<HTMLButtonElement>) {
    if (event.detail === 0 || !isDoubleClick()) {
      dialogRef.current?.close();
    }
  }

  // Enter held down on a poster opens the modal and then repeats on the cross.
  function handleCrossKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.repeat) {
      event.preventDefault();
    }
  }

  // The cross, the overlay and Escape all end here. Go back only once.
  function handleClose() {
    if (!isClosedRef.current) {
      isClosedRef.current = true;
      router.back();
    }
  }

  // The dialog covers the screen and scrolls; the visible window is inside it.
  // So only the overlay around the window has the dialog itself as target.
  // The press must start there too: selecting text may end over the overlay.
  function handleClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget && isPressedOnOverlayRef.current) {
      event.currentTarget.close();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="TV series details"
      onClose={handleClose}
      onPointerDown={(event) => {
        isPressedOnOverlayRef.current =
          event.target === event.currentTarget && !isDoubleClick();
      }}
      onClick={handleClick}
      className="scroll-fancy [--scrollbar-thumb:var(--color-amber-400)] fixed inset-0 m-0 size-full max-h-none max-w-none grid-cols-[minmax(0,1fr)] overflow-y-auto overscroll-contain bg-transparent px-4 py-[15px] text-foreground [scrollbar-gutter:stable] backdrop:bg-black/75 open:grid"
    >
      {/* The least height keeps the window in place when the data replaces the
          loading state, which is shorter. */}
      <div className="relative m-auto min-h-[calc(100dvh-30px)] w-full max-w-4xl rounded-lg bg-background p-5 sm:min-h-[min(100dvh-30px,46rem)] pr-18 md:px-8 md:py-12 md:pr-18">
        <button
          type="button"
          aria-label="Close"
          onClick={handleCrossClick}
          onKeyDown={handleCrossKeyDown}
          className="absolute top-4 right-4 z-10 grid size-10 cursor-pointer place-items-center rounded-full bg-amber-400 text-black -outline-offset-4 outline-black hover:bg-amber-300 focus-visible:outline-2"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="size-5 fill-none stroke-current stroke-3 [stroke-linecap:round]"
          >
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
        {children}
      </div>
    </dialog>
  );
}
