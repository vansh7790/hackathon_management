import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, AlertTriangle, CheckCircle2, Eye, ChevronDown, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/dashboard-shell";
import { biasAlerts, judges } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/dashboard/fairness")({ component: Page });

function Gauge({ value, label, danger = false }: { value: number; label: string; danger?: boolean }) {
  const angle = (value / 100) * 180;
  const healthyColor = "oklch(0.62 0.13 175)";
  const warningColor = "oklch(0.75 0.14 75)";
  const criticalColor = "oklch(0.6 0.22 25)";
  const color = danger
    ? value > 60 ? criticalColor : value > 30 ? warningColor : healthyColor
    : value > 80 ? healthyColor : value > 50 ? warningColor : criticalColor;
  const status = danger
    ? value > 60 ? "Critical" : value > 30 ? "Warning" : "Healthy"
    : value > 80 ? "Healthy" : value > 50 ? "Warning" : "Critical";
  return (
    <div className="text-center">
      <div className="relative mx-auto h-28 w-48">
        <svg viewBox="0 0 200 110" className="h-full w-full">
          <path d="M 10 100 A 90 90 0 0 1 190 100" fill="none" stroke="var(--color-muted)" strokeWidth="12" strokeLinecap="round" />
          <motion.path d="M 10 100 A 90 90 0 0 1 190 100" fill="none" stroke={color} strokeWidth="12" strokeLinecap="round"
            initial={{ pathLength: 0 }} animate={{ pathLength: value / 100 }} transition={{ duration: 1.2, ease: "easeOut" }} />
          <motion.line x1="100" y1="100" x2="100" y2="25"
            stroke={color} strokeWidth="3" strokeLinecap="round"
            initial={{ rotate: -90 }} animate={{ rotate: angle - 90 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={{ transformOrigin: "100px 100px" }} />
          <circle cx="100" cy="100" r="6" fill={color} />
        </svg>
        <div className="absolute inset-x-0 bottom-0 text-center text-2xl font-bold">{value}%</div>
      </div>
      <div className="mt-1 text-sm font-medium">{label}</div>
      <div className="text-[10px] uppercase tracking-wider" style={{ color }}>{status}</div>
    </div>
  );
}

type Level = "High" | "Medium" | "Low" | "Insufficient Data";

function Page() {
  const fairnessScore = 87;
  const biasRisk = 32;
  const transparency = 94;
  const consistency = 78;

  const flagged = judges.map(j => {
    const level: Level = j.bias > 30 ? "High" : j.bias > 15 ? "Medium" : j.assigned < 2 ? "Insufficient Data" : "Low";
    const first = j.name.split(" ")[0];
    const summary =
      level === "High" ? `Strong evidence ${first} scores significantly lower than other reviewers on comparable projects. We recommend a second review on their assignments.`
      : level === "Medium" ? `${first}'s scores show moderate inconsistency across similar projects. Worth a spot check before finalizing rankings.`
      : level === "Insufficient Data" ? `Not enough evaluations from ${first} yet to draw a fairness conclusion.`
      : `${first} is scoring in line with the panel. No action needed.`;
    return { j, level, summary };
  });

  return (
    <div>
      <PageHeader title="Bias & Fairness" subtitle="Real-time fairness signals, explained in plain English." actions={
        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-3 py-1.5 text-xs font-medium text-accent">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" /> Monitoring active
        </span>
      } />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm"><Gauge value={fairnessScore} label="Fairness Score" /></div>
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm"><Gauge value={biasRisk} label="Bias Risk Meter" danger /></div>
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm"><Gauge value={transparency} label="Transparency Score" /></div>
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm"><Gauge value={consistency} label="Evaluation Consistency" /></div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm lg:col-span-2">
          <div className="mb-4 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <h3 className="text-lg font-semibold">Flagged reviewers</h3>
          </div>
          <div className="space-y-3">
            {flagged.map((f, i) => <ReviewerSummary key={f.j.id} f={f} delay={i * 0.04} />)}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Alert Center</h3>
            <span className="rounded-full bg-destructive/15 px-2 py-0.5 text-[10px] font-medium text-destructive">{biasAlerts.length} active</span>
          </div>
          <div className="mt-4 space-y-3">
            {biasAlerts.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                className={`rounded-xl border p-4 ${a.level === "high" ? "border-destructive/40 bg-destructive/10" : a.level === "medium" ? "border-warning/40 bg-warning/10" : "border-accent/40 bg-accent/10"}`}>
                <div className="flex items-start gap-2 text-sm">
                  {a.level === "high" ? <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" /> :
                   a.level === "medium" ? <Eye className="mt-0.5 h-4 w-4 shrink-0 text-warning" /> :
                   <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />}
                  <div className="min-w-0">
                    <div className="font-medium">{a.judge}</div>
                    <p className="mt-1 text-sm">{a.message}</p>
                    <p className="mt-1 text-[10px] text-muted-foreground">{a.time}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-4 rounded-xl bg-muted/50 p-3 text-[11px] text-muted-foreground">
            <Shield className="mr-1 inline h-3 w-3 text-primary" /> All evaluations are cryptographically logged for audit trail.
          </div>
        </div>
      </div>
    </div>
  );
}

function ReviewerSummary({ f, delay }: { f: { j: any; level: Level; summary: string }; delay: number }) {
  const [open, setOpen] = useState(false);
  const badgeMap: Record<Level, string> = {
    High: "bg-destructive/10 text-destructive border-destructive/30",
    Medium: "bg-warning/10 text-warning border-warning/30",
    Low: "bg-accent/10 text-accent border-accent/30",
    "Insufficient Data": "bg-muted text-muted-foreground border-border",
  };
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}
      className="rounded-xl border border-border bg-background p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{f.j.name.split(" ").map((n: string) => n[0]).join("")}</div>
          <div className="min-w-0">
            <div className="truncate font-semibold">{f.j.name}</div>
            <div className="truncate text-xs text-muted-foreground">{f.j.expertise.join(" · ")}</div>
          </div>
        </div>
        <span className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-semibold ${badgeMap[f.level]}`}>{f.level}</span>
      </div>
      <p className="mt-3 text-base leading-relaxed">{f.summary}</p>
      <div className="mt-3 flex items-center justify-between">
        <button onClick={() => setOpen(o => !o)} className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
          <ChevronDown className={`h-3.5 w-3.5 transition ${open ? "rotate-180" : ""}`} /> Details
        </button>
        {f.level === "High" && <Button size="sm" variant="outline" className="h-7 text-xs">Request second review</Button>}
      </div>
      {open && (
        <div className="mt-3 grid grid-cols-3 gap-3 rounded-lg bg-muted/40 p-3 text-xs text-muted-foreground">
          <div><div className="font-medium text-foreground">z-score</div>{((f.j.bias - 15) / 10).toFixed(2)}</div>
          <div><div className="font-medium text-foreground">Confidence</div>{Math.min(95, 60 + f.j.bias)}%</div>
          <div><div className="font-medium text-foreground">Evaluations</div>{f.j.assigned}</div>
        </div>
      )}
    </motion.div>
  );
}