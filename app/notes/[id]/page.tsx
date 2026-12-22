import { Suspense } from "react";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { fetchNoteById } from "@/lib/api";
import NoteDetailsClient from "./NoteDetails.client";

type Props = {
  params: Promise<{ id: string }>;
};

// Reading params and fetching the note happen inside <Suspense>, so the page
// shell renders instantly and the note streams in.
async function NoteDetailsContent({ params }: Props) {
  const { id } = await params;
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NoteDetailsClient />
    </HydrationBoundary>
  );
}

export default function NoteDetails({ params }: Props) {
  return (
    <Suspense fallback={<p>Loading, please wait...</p>}>
      <NoteDetailsContent params={params} />
    </Suspense>
  );
}
