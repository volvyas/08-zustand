import type { Metadata } from "next";
import NoteForm from "@/components/NoteForm/NoteForm";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";
import css from "./CreateNote.module.css";

const title = "Create note | NoteHub";
const description =
  "Create a new note in NoteHub: add a title, content and a tag. Your draft is saved automatically.";
const url = `${SITE_URL}/notes/action/create`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: SITE_NAME,
    images: [OG_IMAGE],
    type: "website",
  },
};

export default function CreateNote() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Create note</h1>
        <NoteForm />
      </div>
    </main>
  );
}
