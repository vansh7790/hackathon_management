import { createFileRoute } from "@tanstack/react-router";
import { JudgePageHeader } from "@/components/judge-shell";
import { projects } from "@/lib/mock-data";
import { Star, Calendar, MessageSquare } from "lucide-react";

export const Route = createFileRoute("/judge/feedback")({ component: Page });

const history = projects.slice(0, 7).map((p, i) => ({
  ...p,
  date: new Date(Date.now() - i * 86400000).toISOString().slice(0, 10),
  score: 32 + ((i * 7) % 18),
  comment: [
    "Outstanding execution and clarity. Strong real-world potential.",
    "Solid technical foundation. Suggested deeper user research.",
    "Creative direction but needs sharper problem framing.",
    "Impressive UX. Backend scalability needs validation.",
    "Great pitch — recommended demo polish before finals.",
    "Innovative approach with measurable impact in pilot.",
    "Promising idea, weaker on differentiation versus incumbents.",
  ][i],
}));

function Page() {
  return (
    <div>
      <JudgePageHeader title="Feedback History" subtitle="All evaluations you have submitted." />
      <div className="space-y-4">
        {history.map(h => (
          <div key={h.id} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{h.domain}</div>
                <h3 className="mt-0.5 text-sm font-semibold">{h.name}</h3>
                <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {h.date}</span>
                  <span className="flex items-center gap-1"><MessageSquare className="h-3 w-3" /> 1 comment</span>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-1.5">
                <Star className="h-4 w-4 fill-primary text-primary" />
                <span className="text-sm font-bold text-primary tabular-nums">{h.score}/50</span>
              </div>
            </div>
            <p className="mt-3 rounded-lg border border-border bg-background p-3 text-sm text-muted-foreground">"{h.comment}"</p>
          </div>
        ))}
      </div>
    </div>
  );
}