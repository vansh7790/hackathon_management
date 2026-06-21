import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Target, Sparkles, CheckCircle2, ChevronDown } from "lucide-react";
import { PageHeader } from "@/components/dashboard-shell";
import { projects, judges, reviewerExplanation } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/dashboard/assignments")({ component: Page });

function match(judgeExpertise: string[], projectTech: string[], domainMatch: boolean) {
  const overlap = judgeExpertise.filter(e => projectTech.some(t => t.toLowerCase().includes(e.toLowerCase()) || e.toLowerCase().includes(t.toLowerCase()))).length;
  return Math.max(40, Math.min(98, 45 + overlap * 18 + (domainMatch ? 25 : 0)));
}

function Page() {
  const assignments = projects.slice(0, 10).map(p => {
    const ranked = judges.map(j => ({ j, score: match(j.expertise, p.technologies, j.domain === p.domain) })).sort((a, b) => b.score - a.score);
    return {
      p,
      primary: ranked[0],
      secondary: ranked[1],
      confidence: Math.round((ranked[0].score + ranked[1].score) / 2),
      explanation: reviewerExplanation(ranked[0].j.expertise, p.technologies, ranked[0].j.domain === p.domain),
    };
  });
  const avgConf = Math.round(assignments.reduce((s, a) => s + a.confidence, 0) / assignments.length);

  return (
    <div>
      <PageHeader title="Reviewer Assignment" subtitle="AI explains why each reviewer was matched to each project." actions={
        <Button className="bg-primary text-primary-foreground"><Sparkles className="mr-2 h-4 w-4" /> Re-run AI Match</Button>
      } />

      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        <Stat label="Avg Confidence" value={`${avgConf}%`} tone="text-primary bg-primary/10" />
        <Stat label="Projects" value={`${assignments.length}`} tone="text-secondary-foreground bg-secondary/40" />
        <Stat label="Reviewers Engaged" value={`${judges.length}`} tone="text-accent bg-accent/10" />
        <Stat label="Conflicts" value="0" tone="text-accent bg-accent/10" />
      </div>

      <div className="space-y-3">
        {assignments.map((a, i) => (
          <AssignmentRow key={a.p.id} a={a} i={i} />
        ))}
      </div>
    </div>
  );
}

function AssignmentRow({ a, i }: any) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i, 8) * 0.03 }}
      className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <div className="grid gap-4 md:grid-cols-[1fr_1fr_auto]">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">{a.p.domain}</span>
            <span className="text-[11px] text-muted-foreground">Project</span>
          </div>
          <div className="mt-1 truncate text-base font-semibold">{a.p.name}</div>
          <div className="mt-0.5 text-xs text-muted-foreground">{a.p.technologies.slice(0,4).join(" · ")}</div>
        </div>

        <div className="min-w-0">
          <div className="text-[11px] text-muted-foreground">Assigned reviewer</div>
          <div className="mt-1 flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{a.primary.j.name.split(" ").map((n: string) => n[0]).join("")}</div>
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold">{a.primary.j.name}</div>
              <div className="truncate text-xs text-muted-foreground">{a.primary.j.expertise.slice(0,2).join(", ")}</div>
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className="inline-flex items-center gap-1 text-[11px] text-accent"><CheckCircle2 className="h-3 w-3" /> Approved</div>
          <div className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">Confidence</div>
          <div className={`text-lg font-bold ${a.confidence > 80 ? "text-accent" : a.confidence > 60 ? "text-primary" : "text-warning"}`}>{a.confidence}%</div>
        </div>
      </div>

      {/* PRIMARY content: explanation */}
      <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 p-4">
        <div className="mb-1 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-primary">
          <Sparkles className="h-3 w-3" /> Why this match
        </div>
        <p className="text-sm leading-relaxed">{a.explanation}</p>
      </div>

      <button onClick={() => setOpen(o => !o)} className="mt-3 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
        <ChevronDown className={`h-3.5 w-3.5 transition ${open ? "rotate-180" : ""}`} /> {open ? "Hide" : "Show"} raw match details
      </button>
      {open && (
        <div className="mt-3 grid gap-3 rounded-xl border border-border bg-background p-4 text-xs text-muted-foreground sm:grid-cols-3">
          <div><div className="font-medium text-foreground">Primary score</div>{a.primary.score}%</div>
          <div><div className="font-medium text-foreground">Secondary reviewer</div>{a.secondary.j.name} ({a.secondary.score}%)</div>
          <div><div className="font-medium text-foreground">Domain match</div>{a.primary.j.domain === a.p.domain ? "Yes" : "No"}</div>
        </div>
      )}
    </motion.div>
  );
}

function JudgeChip({ j, score, primary }: any) {
  return (
    <div className={`flex items-center gap-2 rounded-lg border p-2 ${primary ? "border-primary/30 bg-primary/5" : "border-border bg-background"}`}>
      <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">{j.name.split(" ").map((n: string) => n[0]).join("")}</div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-xs font-medium">{j.name}</div>
        <div className="truncate text-[10px] text-muted-foreground">{j.expertise[0]}</div>
      </div>
      <div className="text-xs font-bold text-primary">{score}%</div>
    </div>
  );
}

function Stat({ label, value, tone }: any) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <div className={`grid h-9 w-9 place-items-center rounded-lg ${tone}`}><Target className="h-4 w-4" /></div>
      <div className="mt-4 text-2xl font-bold">{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}