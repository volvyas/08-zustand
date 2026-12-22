"use client";

type Props = {
  error: unknown;
};

export default function NoteDetailsError({ error }: Props) {
  const message = error instanceof Error ? error.message : String(error);

  return <p>Could not fetch the list of notes. {message}</p>;
}
