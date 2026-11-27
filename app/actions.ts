"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db, schema } from "@/lib/db";

export async function createNote(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim() || "Untitled";
  const body = String(formData.get("body") ?? "").trim();
  if (!body) return;
  const [note] = await db.insert(schema.notes).values({ title, body }).returning();
  revalidatePath("/");
  redirect(`/notes/${note.id}`);
}

export async function updateNoteBody(id: number, body: string) {
  await db.update(schema.notes).set({ body }).where(eq(schema.notes.id, id));
  revalidatePath(`/notes/${id}`);
  revalidatePath("/");
}

export async function deleteNote(id: number) {
  await db.delete(schema.notes).where(eq(schema.notes.id, id));
  revalidatePath("/");
  redirect("/");
}
