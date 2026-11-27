import Link from "next/link";
import { desc, ilike, or } from "drizzle-orm";
import { createNote } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { db, schema } from "@/lib/db";

export default async function NotesPage({ searchParams }: PageProps<"/">) {
  const { q } = (await searchParams) as { q?: string };
  const query = q?.trim();
  const notes = await db
    .select()
    .from(schema.notes)
    .where(query ? or(ilike(schema.notes.title, `%${query}%`), ilike(schema.notes.body, `%${query}%`)) : undefined)
    .orderBy(desc(schema.notes.createdAt));

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Notes</h1>
        <p className="text-sm text-muted-foreground">
          A tiny demo of the pattern: <strong>your data</strong> + <strong>a button that calls AI</strong>. Replace it with your own idea.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>New note</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={createNote} className="space-y-3">
            <Input name="title" placeholder="Title" />
            <Textarea name="body" placeholder="Write something messy…" rows={4} required />
            <Button type="submit">Save note</Button>
          </form>
        </CardContent>
      </Card>

      <form className="flex gap-2">
        <Input name="q" defaultValue={query} placeholder="Search notes (keyword only…)" />
        <Button type="submit" variant="secondary">Search</Button>
      </form>

      <div className="grid gap-3">
        {notes.length === 0 && <p className="text-sm text-muted-foreground">No notes found.</p>}
        {notes.map((n) => (
          <Link key={n.id} href={`/notes/${n.id}`}>
            <Card className="transition hover:shadow-md">
              <CardHeader>
                <CardTitle className="text-base">{n.title}</CardTitle>
                <CardDescription className="line-clamp-2">{n.body}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
