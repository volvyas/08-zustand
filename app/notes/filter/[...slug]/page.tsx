import { notFound } from "next/navigation";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { fetchNotes, PER_PAGE } from "@/lib/api";
import { NOTE_TAGS, type NoteTag } from "@/types/note";
import NotesClient from "./Notes.client";

type Props = {
  params: Promise<{ slug: string[] }>;
};

export default async function NotesByTag({ params }: Props) {
  const { slug } = await params;
  const [segment] = slug;

  // "all" is a UI-only filter: the backend expects no tag at all in that case.
  let tag: NoteTag | undefined;
  if (segment !== "all") {
    if (slug.length > 1 || !NOTE_TAGS.includes(segment as NoteTag)) notFound();
    tag = segment as NoteTag;
  } else if (slug.length > 1) {
    notFound();
  }

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["notes", tag ?? "all", "", 1],
    queryFn: () => fetchNotes({ page: 1, perPage: PER_PAGE, search: "", tag }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {/* key resets search and page when the tag changes */}
      <NotesClient key={tag ?? "all"} tag={tag} />
    </HydrationBoundary>
  );
}
