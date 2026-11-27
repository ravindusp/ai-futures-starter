import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { ImproveNote } from "@/components/app/improve-note";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db, schema } from "@/lib/db";

export default async function NotePage({ params }: PageProps<"/notes/[id]">) {
  const { id } = await params;
  const [note] = await db.select().from(schema.notes).where(eq(schema.notes.id, Number(id)));
  if (!note) notFound();

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <Link href="/" className="text-sm text-muted-foreground hover:underline">← All notes</Link>
      <Card>
        <CardHeader>
          <CardTitle>{note.title}</CardTitle>
          <p className="text-xs text-muted-foreground">{note.createdAt.toLocaleString()}</p>
        </CardHeader>
        <CardContent>
          <p className="whitespace-pre-wrap">{note.body}</p>
        </CardContent>
      </Card>
      <ImproveNote id={note.id} />
    </div>
  );
}
