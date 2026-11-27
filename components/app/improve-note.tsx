"use client";

import { useState, useTransition } from "react";
import { Sparkles } from "lucide-react";
import { toast } from "sonner";
import { deleteNote, updateNoteBody } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { callAi } from "@/lib/dev-usage";

/** The example AI feature: one button, one call, plain text back. */
export function ImproveNote({ id }: { id: number }) {
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [pending, startTransition] = useTransition();

  async function improve() {
    setLoading(true);
    try {
      const { text } = await callAi<{ text: string }>("/api/ai/improve", { id });
      setResult(text);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "AI request failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <Button onClick={improve} disabled={loading}>
          <Sparkles /> {loading ? "Thinking… (no streaming yet 😴)" : "Improve this note"}
        </Button>
        <Button variant="ghost" onClick={() => startTransition(() => deleteNote(id))} disabled={pending}>
          Delete
        </Button>
      </div>
      {result && (
        <Card className="border-primary/40">
          <CardHeader>
            <CardTitle className="text-base">✨ Improved version</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="whitespace-pre-wrap">{result}</p>
            <Button
              size="sm"
              variant="secondary"
              disabled={pending}
              onClick={() =>
                startTransition(async () => {
                  await updateNoteBody(id, result);
                  setResult(null);
                  toast.success("Note updated");
                })
              }
            >
              Use this version
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
