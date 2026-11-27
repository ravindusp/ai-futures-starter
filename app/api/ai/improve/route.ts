import { eq } from "drizzle-orm";
import { ask } from "@/lib/ai";
import { aiError, aiJson } from "@/lib/ai-response";
import { db, schema } from "@/lib/db";
import { NOTE_EDITOR_SYSTEM } from "@/lib/prompts";

/**
 * 👋 START HERE. This is the app's only AI feature right now.
 * It sends one note to the model and gets plain text back.
 * Ideas: return structured JSON, stream the answer, let the model call tools…
 */
export async function POST(req: Request) {
  try {
    const { id } = (await req.json()) as { id: number };
    const [note] = await db.select().from(schema.notes).where(eq(schema.notes.id, id));
    if (!note) return Response.json({ error: "Note not found" }, { status: 404 });

    const { text, usage } = await ask(NOTE_EDITOR_SYSTEM, `Title: ${note.title}\n\n${note.body}`, {
      route: "improve-note",
    });
    return aiJson({ text }, usage);
  } catch (err) {
    return aiError(err);
  }
}
