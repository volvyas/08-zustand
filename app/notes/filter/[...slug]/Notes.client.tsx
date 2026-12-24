"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useDebouncedCallback } from "use-debounce";
import toast from "react-hot-toast";
import { fetchNotes, PER_PAGE } from "@/lib/api";
import NoteList from "@/components/NoteList/NoteList";
import SearchBox from "@/components/SearchBox/SearchBox";
import Pagination from "@/components/Pagination/Pagination";
import type { NoteTag } from "@/types/note";
import css from "./NotesPage.module.css";

interface NotesClientProps {
  tag?: NoteTag;
}

export default function NotesClient({ tag }: NotesClientProps) {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const { data, isError, isSuccess, isFetching } = useQuery({
    queryKey: ["notes", tag ?? "all", search, currentPage],
    queryFn: () =>
      fetchNotes({ page: currentPage, perPage: PER_PAGE, search, tag }),
    placeholderData: keepPreviousData,
    refetchOnMount: false,
  });

  const notes = data?.notes ?? [];
  const totalPages = data?.totalPages ?? 0;

  useEffect(() => {
    if (isError) {
      // A fixed id shows the toast once, even when the effect runs twice
      // (React Strict Mode in development).
      toast.error("Failed to load notes. Please try again later.", {
        id: "notes-error",
      });
    }
  }, [isError]);

  useEffect(() => {
    if (isSuccess && data.notes.length === 0) {
      toast(search ? "No notes match your search." : "You have no notes yet.", {
        id: "notes-empty",
      });
    }
  }, [isSuccess, data, search]);

  const handleSearch = useDebouncedCallback((value: string) => {
    setSearch(value);
    setCurrentPage(1);
  }, 500);

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox onChange={handleSearch} />
        {totalPages > 1 && (
          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        )}
        <Link href="/notes/action/create" className={css.button}>
          Create note +
        </Link>
      </header>
      {isFetching && <p>Loading notes...</p>}
      {notes.length > 0 && <NoteList notes={notes} />}
    </div>
  );
}
