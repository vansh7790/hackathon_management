import { createFileRoute, Link } from "@tanstack/react-router";
import { JudgePageHeader } from "@/components/judge-shell";
import { projects } from "@/lib/mock-data";
import { ClipboardCheck, ArrowRight, ListChecks } from "lucide-react";

export const Route = createFileRoute("/judge/evaluations")({ component: Page });

const rows = projects.slice(0, 12).map((p, i) => ({
  ...p,
  status: i < 7 ? "Submitted" : i < 10 ? "Draft" : "Not Started",
  score: i < 7 ? 60 + ((i * 7) % 35) : null,
}));

function Page() {
  return (
    <div>
      <JudgePageHeader title="Evaluations" subtitle="All projects in your evaluation queue across rounds." />
      <div className="grid gap-4 md:grid-cols-3">
        {[
          { l: "Submitted", v: rows.filter(r => r.status === "Submitted").length, c: "text-accent" },
          { l: "Drafts", v: rows.filter(r => r.status === "Draft").length, c: "text-primary" },
          { l: "Not Started", v: rows.filter(r => r.status === "Not Started").length, c: "text-orange-500" },
        ].map(s => (
          <div key={s.l} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.l}</div>
            <div className={`mt-2 text-3xl font-bold ${s.c}`}>{s.v}</div>
          </div>
        ))}
      </div>
      <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-5 py-3 text-left">Project</th>
              <th className="px-5 py-3 text-left">Domain</th>
              <th className="px-5 py-3 text-left">Status</th>
              <th className="px-5 py-3 text-right">Score</th>
              <th className="px-5 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map(r => (
              <tr key={r.id} className="hover:bg-muted/30">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <ListChecks className="h-4 w-4 text-primary" />
                    <span className="font-medium">{r.name}</span>
                  </div>
                </td>
                <td className="px-5 py-3 text-muted-foreground">{r.domain}</td>
                <td className="px-5 py-3">
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                    r.status === "Submitted" ? "bg-accent/10 text-accent" :
                    r.status === "Draft" ? "bg-primary/10 text-primary" :
                    "bg-orange-500/10 text-orange-500"
                  }`}>{r.status}</span>
                </td>
                <td className="px-5 py-3 text-right tabular-nums">{r.score ? `${r.score}/50` : "—"}</td>
                <td className="px-5 py-3 text-right">
                  <Link to="/judge/evaluate/$id" params={{ id: r.id }}
                    className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline">
                    <ClipboardCheck className="h-3.5 w-3.5" /> {r.status === "Submitted" ? "Edit" : "Evaluate"} <ArrowRight className="h-3 w-3" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}