"use client";

import Form from "next/form";
import Link from "next/link";
import {
  useRouter,
  useSearchParams,
  useSelectedLayoutSegment,
} from "next/navigation";
import {
  type SubmitEvent,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  isSearchQueryTooLong,
  MAX_QUERY_LENGTH,
  normalizeSearchQuery,
} from "@/lib/searchQuery";

const ERROR_ID = "search-error";

function subscribeToReadyState(onChange: () => void) {
  document.addEventListener("readystatechange", onChange);
  return () => document.removeEventListener("readystatechange", onChange);
}

/**
 * False on the server and until the first page has fully arrived. The posters
 * are streamed in the same HTML document, so it stays "loading" until then.
 */
function useIsPageLoaded(): boolean {
  return useSyncExternalStore(
    subscribeToReadyState,
    () => document.readyState !== "loading",
    () => false,
  );
}

export function SearchForm() {
  const router = useRouter();
  const segment = useSelectedLayoutSegment();
  const isPageLoaded = useIsPageLoaded();
  const isModalOpen = useSelectedLayoutSegment("modal") !== null;
  const currentQuery = normalizeSearchQuery(
    useSearchParams().get("query") ?? "",
  );
  const [urlQuery, setUrlQuery] = useState(currentQuery);
  const [isTooLong, setIsTooLong] = useState(false);
  const lastQueryRef = useRef(urlQuery);
  const inputRef = useRef<HTMLInputElement>(null);

  // The modal has its own address without the query, but the results of the
  // search are still under it. Keep the last query until the modal is closed.
  if (!isModalOpen && urlQuery !== currentQuery) {
    setUrlQuery(currentQuery);
  }

  // Follow the address after Back or Forward. When this form changed the
  // address itself, keep the field: the user may already be typing again.
  useEffect(() => {
    if (urlQuery !== lastQueryRef.current) {
      lastQueryRef.current = urlQuery;
      setInputValue(urlQuery);
    }
  }, [urlQuery]);

  // Opening the modal cancels a search that is still loading. Forget that
  // search, or the form would ignore the same title when it is sent again.
  useEffect(() => {
    if (isModalOpen) {
      lastQueryRef.current = urlQuery;
    }
  }, [isModalOpen, urlQuery]);

  function setInputValue(value: string) {
    if (inputRef.current) {
      inputRef.current.value = value;
      setIsTooLong(false);
    }
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    const value = inputRef.current?.value ?? "";
    const query = normalizeSearchQuery(value);
    if (isSearchQueryTooLong(value)) {
      event.preventDefault();
      setIsTooLong(true);
      inputRef.current?.focus();
    } else if (query === lastQueryRef.current) {
      event.preventDefault();
    } else if (query === "") {
      event.preventDefault();
      handleClear();
      router.push("/");
    } else {
      lastQueryRef.current = query;
    }
  }

  function handleClear() {
    lastQueryRef.current = "";
    setInputValue("");
    inputRef.current?.focus();
  }

  // The 404 page and the page of one series have no search.
  if (segment === "/_not-found" || segment === "shows") {
    return null;
  }

  return (
    <Form action="/" role="search" onSubmit={handleSubmit} className="pb-6">
      <label htmlFor="search-query" className="sr-only">
        Search TV series by title
      </label>
      <div className="flex flex-wrap gap-3">
        <input
          ref={inputRef}
          id="search-query"
          name="query"
          type="text"
          enterKeyHint="search"
          autoComplete="off"
          placeholder="Search by title"
          defaultValue={urlQuery}
          onChange={(event) =>
            setIsTooLong(isSearchQueryTooLong(event.target.value))
          }
          aria-invalid={isTooLong}
          aria-describedby={isTooLong ? ERROR_ID : undefined}
          className="min-w-0 grow basis-full rounded-lg border border-neutral-500 bg-background px-4 py-2.5 text-foreground outline-offset-2 outline-accent placeholder:text-neutral-600 focus-visible:border-accent focus-visible:outline-2 aria-invalid:border-red-700 sm:basis-0 dark:placeholder:text-neutral-400 dark:aria-invalid:border-red-400"
        />
        {urlQuery !== "" && (
          <Link
            href="/"
            onNavigate={handleClear}
            className="grow rounded-lg border border-neutral-500 px-5 py-2.5 text-center font-bold outline-offset-2 outline-accent hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:outline-2 sm:grow-0"
          >
            Clear
          </Link>
        )}
        <button
          type="submit"
          disabled={!isPageLoaded}
          className="grow cursor-pointer rounded-lg bg-amber-400 px-5 py-2.5 font-bold text-black outline-offset-2 outline-accent hover:bg-amber-300 focus-visible:outline-2 disabled:cursor-not-allowed disabled:bg-neutral-300 disabled:text-neutral-500 sm:grow-0 dark:disabled:bg-neutral-700 dark:disabled:text-neutral-400"
        >
          Search
        </button>
      </div>
      {isTooLong && (
        <p
          id={ERROR_ID}
          role="alert"
          className="pt-2 text-sm font-medium text-red-700 dark:text-red-400"
        >
          Use {MAX_QUERY_LENGTH} characters or fewer.
        </p>
      )}
    </Form>
  );
}
