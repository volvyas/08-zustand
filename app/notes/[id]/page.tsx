import { cache, Suspense } from "react";
import type { Metadata } from "next";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { fetchNoteById } from "@/lib/api";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";
import NoteDetailsClient from "./NoteDetails.client";
import css from "./NoteDetails.module.css";

type Props = {
  params: Promise<{ id: string }>;
};

// One request per render: shared by generateMetadata and the page.
const getNote = cache(fetchNoteById);

const DESCRIPTION_LENGTH = 160;

function shorten(text: string, max = DESCRIPTION_LENGTH) {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > max ? `${clean.slice(0, max - 1).trimEnd()}…` : clean;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const url = `${SITE_URL}/notes/${id}`;

  try {
    const note = await getNote(id);
    const title = `${note.title} | NoteHub`;
    const description = note.content
      ? shorten(note.content)
      : `Note "${note.title}" with tag ${note.tag} in NoteHub.`;

    return {
      title,
      description,
      alternates: { canonical: url },
      openGraph: {
        title,
        description,
        url,
        siteName: SITE_NAME,
        images: [OG_IMAGE],
        type: "article",
      },
    };
  } catch {
    const title = "Note not found | NoteHub";
    const description = "This note does not exist or could not be loaded.";
    return {
      title,
      description,
      openGraph: { title, description, url, images: [OG_IMAGE] },
    };
  }
}

// Reading params and fetching the note happen inside <Suspense>, so the page
// shell renders instantly and the note streams in.
async function NoteDetailsContent({ params }: Props) {
  const { id } = await params;
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["note", id],
    queryFn: () => getNote(id),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NoteDetailsClient />
    </HydrationBoundary>
  );
}

export default function NoteDetails({ params }: Props) {
  return (
    <main className={css.main}>
      <Suspense fallback={<p>Loading, please wait...</p>}>
        <NoteDetailsContent params={params} />
      </Suspense>
    </main>
  );
}
