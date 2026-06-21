import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Upload, FileSpreadsheet, CheckCircle2, AlertTriangle, ShieldAlert, ShieldCheck, Sparkles, Users2 } from "lucide-react";
import { PageHeader } from "@/components/dashboard-shell";
import { participants, riskSummary } from "@/lib/mock-data";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/dashboard/registrations")({ component: Page });

type RiskLevel = "all" | "high" | "medium" | "low";

function Page() {
  const [q, setQ] = useState("");
  const [risk, setRisk] = useState<RiskLevel>("all");
  const [uploaded, setUploaded] = useState(false);

  const list = participants.filter(p =>
    (risk === "all" || p.risk === risk) &&
    (p.name.toLowerCase().includes(q.toLowerCase()) || p.university.toLowerCase().includes(q.toLowerCase()) || p.projectIdea.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div>
      <PageHeader title="Registration Intelligence" subtitle="AI-screened registrations with plain-English explanations." actions={
        <Button className="bg-primary text-primary-foreground"><Sparkles className="mr-2 h-4 w-4" /> Re-run analysis</Button>
      } />

      {/* Risk summary */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard label="Total registrations" value={riskSummary.total} icon={Users2} tone="primary" />
        <StatCard label="High risk" value={riskSummary.high} icon={ShieldAlert} tone="destructive" />
        <StatCard label="Medium risk" value={riskSummary.medium} icon={AlertTriangle} tone="warning" />
        <StatCard label="Low risk" value={riskSummary.low} icon={ShieldCheck} tone="accent" />
        <StatCard label="Fraud rings detected" value={riskSummary.rings} icon={ShieldAlert} tone="destructive" />
      </div>

      {/* CSV upload workflow */}
      <div className="mb-6 grid gap-4 lg:grid-cols-[1fr_360px]">
        <CsvDropzone uploaded={uploaded} onUpload={() => setUploaded(true)} />
        {uploaded && (
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-accent/30 bg-accent/5 p-5">
            <div className="flex items-center gap-2 text-accent">
              <CheckCircle2 className="h-4 w-4" />
              <h3 className="text-sm font-semibold">Upload processed</h3>
            </div>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="flex justify-between"><span className="text-muted-foreground">Rows ingested</span><span className="font-semibold">312</span></li>
              <li className="flex justify-between"><span className="text-muted-foreground">Teams created</span><span className="font-semibold">78</span></li>
              <li className="flex justify-between"><span className="text-muted-foreground">Ground truth matches</span><span className="font-semibold">96%</span></li>
              <li className="flex justify-between"><span className="text-muted-foreground">Fraud rings detected</span><span className="font-semibold text-destructive">2</span></li>
            </ul>
          </motion.div>
        )}
      </div>

      {/* Filters */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by name, university, or project idea…" className="pl-9" />
        </div>
        <div className="flex gap-1.5 rounded-full border border-border bg-card p-1">
          {(["all","high","medium","low"] as RiskLevel[]).map(r => (
            <button key={r} onClick={() => setRisk(r)}
              className={`rounded-full px-3 py-1 text-xs capitalize ${risk === r ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Participant cards (explanation-first) */}
      <div className="grid gap-4 lg:grid-cols-2">
        {list.slice(0, 24).map((p, i) => (
          <motion.div key={p.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i, 12) * 0.03 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div className="flex min-w-0 items-start gap-3">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary text-sm font-bold text-primary-foreground">
                  {p.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold">{p.name}</div>
                  <div className="truncate text-xs text-muted-foreground">{p.university}</div>
                  <div className="mt-1 truncate text-xs text-primary"><strong>Idea:</strong> {p.projectIdea}</div>
                </div>
              </div>
              <RiskBadge level={p.risk} />
            </div>

            {/* Primary content: human-readable explanation */}
            <p className="mt-4 text-sm leading-relaxed">{p.riskExplanation}</p>

            <div className="mt-3 space-y-1.5">
              {p.riskReasons.map((r, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-muted-foreground">
                  <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${p.risk === "high" ? "bg-destructive" : p.risk === "medium" ? "bg-warning" : "bg-accent"}`} />
                  <span>{r}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
              <div className="flex gap-1.5">
                {p.skills.slice(0, 3).map(s => <span key={s} className="rounded-md border border-border bg-background px-2 py-0.5 text-[11px] text-muted-foreground">{s}</span>)}
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="h-8">Investigate</Button>
                <Button size="sm" className="h-8 bg-primary text-primary-foreground">{p.risk === "high" ? "Reject" : "Approve"}</Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function RiskBadge({ level }: { level: "high" | "medium" | "low" }) {
  const map = {
    high: { c: "bg-destructive/10 text-destructive border-destructive/30", label: "High risk" },
    medium: { c: "bg-warning/10 text-warning border-warning/30", label: "Medium risk" },
    low: { c: "bg-accent/10 text-accent border-accent/30", label: "Low risk" },
  };
  const x = map[level];
  return <span className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-semibold ${x.c}`}>{x.label}</span>;
}

function StatCard({ label, value, icon: Icon, tone }: any) {
  const tones: Record<string, string> = {
    primary: "bg-primary/10 text-primary",
    destructive: "bg-destructive/10 text-destructive",
    warning: "bg-warning/10 text-warning",
    accent: "bg-accent/10 text-accent",
  };
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <div className={`grid h-9 w-9 place-items-center rounded-lg ${tones[tone]}`}><Icon className="h-4 w-4" /></div>
      <div className="mt-4 text-2xl font-bold">{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

function CsvDropzone({ uploaded, onUpload }: { uploaded: boolean; onUpload: () => void }) {
  const [progress, setProgress] = useState(uploaded ? 100 : 0);
  const [dragging, setDragging] = useState(false);

  const simulate = () => {
    if (progress > 0 && progress < 100) return;
    setProgress(1);
    const t = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(t); onUpload(); return 100; }
        return Math.min(100, p + 7 + Math.random() * 10);
      });
    }, 120);
  };

  return (
    <div
      onDragOver={e => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={e => { e.preventDefault(); setDragging(false); simulate(); }}
      className={`rounded-2xl border-2 border-dashed p-6 transition ${dragging ? "border-primary bg-primary/5" : "border-border bg-card"}`}
    >
      <div className="flex items-start gap-4">
        <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary"><FileSpreadsheet className="h-5 w-5" /></div>
        <div className="flex-1">
          <div className="text-sm font-semibold">Bulk upload registrations</div>
          <div className="text-xs text-muted-foreground">Drag a CSV file here or click to browse. We'll validate, deduplicate, and score every row.</div>

          <div className="mt-4 flex flex-wrap gap-3 text-xs">
            {[
              "Schema check",
              "Duplicate detection",
              "Fraud-ring clustering",
              "Skill extraction",
            ].map(c => (
              <span key={c} className="inline-flex items-center gap-1.5 rounded-full bg-secondary/40 px-3 py-1 text-secondary-foreground">
                <CheckCircle2 className="h-3 w-3 text-primary" /> {c}
              </span>
            ))}
          </div>

          {progress > 0 && progress < 100 && (
            <div className="mt-4">
              <div className="mb-1 flex justify-between text-xs"><span className="text-muted-foreground">Processing rows…</span><span className="font-medium">{Math.round(progress)}%</span></div>
              <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full bg-primary transition-all" style={{ width: `${progress}%` }} />
              </div>
            </div>
          )}

          <div className="mt-4">
            <Button onClick={simulate} variant={progress === 100 ? "outline" : "default"} className={progress === 100 ? "" : "bg-primary text-primary-foreground"}>
              <Upload className="mr-2 h-4 w-4" /> {progress === 100 ? "Upload another file" : "Choose CSV"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}