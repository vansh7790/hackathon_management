import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { FolderKanban, CheckCircle2, Timer, Clock, ArrowRight, Activity, TrendingUp, Calendar } from "lucide-react";
import { JudgePageHeader } from "@/components/judge-shell";
import { projects } from "@/lib/mock-data";

export const Route = createFileRoute("/judge/")({ component: Page });

const assigned = projects.slice(0, 12);
const evaluated = assigned.slice(0, 7);
const pending = assigned.slice(7);

function Page() {
  const kpis = [
    { label: "Projects Assigned", value: assigned.length, icon: FolderKanban, tint: "text-primary" },
    { label: "Reviews Completed", value: evaluated.length, icon: CheckCircle2, tint: "text-accent" },
    { label: "Pending Evaluations", value: pending.length, icon: Timer, tint: "text-orange-500" },
    { label: "Avg Review Time", value: "11m 42s", icon: Clock, tint: "text-primary" },
  ];
  return (
    <div>
      <JudgePageHeader title="Welcome back, Dr. Hoffmann" subtitle="Your evaluator workspace · Round 2 closes in 2d 14h." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k, i) => (
          <motion.div key={k.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">{k.label}</div>
              <k.icon className={`h-4 w-4 ${k.tint}`} />
            </div>
            <div className="mt-3 text-3xl font-bold tabular-nums">{k.value}</div>
          </motion.div>
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Pending Reviews</h3>
              <p className="text-xs text-muted-foreground">Projects awaiting your evaluation.</p>
            </div>
            <Link to="/judge/projects" className="text-xs text-primary hover:underline">View all →</Link>
          </div>
          <div className="mt-4 divide-y divide-border">
            {pending.map(p => (
              <div key={p.id} className="flex items-center gap-3 py-3">
                <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-xs font-bold text-primary">{p.name[0]}</div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{p.name}</div>
                  <div className="truncate text-xs text-muted-foreground">{p.domain} · {p.technologies.slice(0, 3).join(" · ")}</div>
                </div>
                <Link to="/judge/evaluate/$id" params={{ id: p.id }}
                  className="inline-flex items-center gap-1 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90">
                  Evaluate <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <h3 className="flex items-center gap-2 text-sm font-semibold"><Calendar className="h-4 w-4 text-primary" /> Evaluation Deadline</h3>
            <div className="mt-3 text-3xl font-bold">Oct 14 · 11:59 PM</div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent" style={{ width: "62%" }} />
            </div>
            <div className="mt-2 flex justify-between text-xs text-muted-foreground"><span>58% complete</span><span>2d 14h left</span></div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <h3 className="flex items-center gap-2 text-sm font-semibold"><Activity className="h-4 w-4 text-primary" /> Recent Activity</h3>
            <ul className="mt-3 space-y-3 text-sm">
              {[
                { t: "Submitted evaluation for MindBloom", s: "2h ago", c: "text-accent" },
                { t: "Updated feedback on EduPath", s: "5h ago", c: "text-primary" },
                { t: "Assigned 3 new projects in Healthcare", s: "Yesterday", c: "text-muted-foreground" },
                { t: "Round 1 reviews finalised", s: "2 days ago", c: "text-muted-foreground" },
              ].map((a, i) => (
                <li key={i} className="flex items-start gap-3">
                  <TrendingUp className={`mt-0.5 h-3.5 w-3.5 ${a.c}`} />
                  <div className="flex-1">
                    <div className="text-sm">{a.t}</div>
                    <div className="text-[11px] text-muted-foreground">{a.s}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}