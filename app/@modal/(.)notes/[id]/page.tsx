import { Suspense } from "react";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { fetchNoteById } from "@/lib/api";
import NotePreviewClient, { NotePreviewLoading } from "./NotePreview.client";

type Props = {
  params: Promise<{ id: string }>;
};

// Reading params and fetching the note happen inside <Suspense>, so the modal
// opens instantly with a loading state while the note streams in.
async function NotePreviewContent({ params }: Props) {
  const { id } = await params;
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotePreviewClient id={id} />
    </HydrationBoundary>
  );
}

export default function NotePreview({ params }: Props) {
  return (
    <Suspense fallback={<NotePreviewLoading />}>
      <NotePreviewContent params={params} />
    </Suspense>
  );
}
