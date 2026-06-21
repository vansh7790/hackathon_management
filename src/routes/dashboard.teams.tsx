import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Users2, Zap } from "lucide-react";
import { PageHeader } from "@/components/dashboard-shell";
import { teams } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/dashboard/teams")({ component: Page });

function ScoreRing({ value, label, color }: { value: number; label: string; color: string }) {
  const r = 26, c = 2 * Math.PI * r;
  return (
    <div className="flex flex-col items-center">
      <div className="relative h-16 w-16">
        <svg className="h-full w-full -rotate-90">
          <circle cx="32" cy="32" r={r} fill="none" stroke="oklch(1 0 0 / 0.1)" strokeWidth="5" />
          <motion.circle cx="32" cy="32" r={r} fill="none" stroke={color} strokeWidth="5" strokeLinecap="round"
            initial={{ strokeDasharray: c, strokeDashoffset: c }}
            animate={{ strokeDashoffset: c - (c * value) / 100 }}
            transition={{ duration: 1, ease: "easeOut" }} />
        </svg>
        <div className="absolute inset-0 grid place-items-center text-sm font-bold">{value}</div>
      </div>
      <div className="mt-2 text-[11px] text-muted-foreground">{label}</div>
    </div>
  );
}

function Page() {
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(true);
  const generate = () => { setGenerating(true); setGenerated(false); setTimeout(() => { setGenerating(false); setGenerated(true); }, 1500); };

  return (
    <div>
      <PageHeader title="AI Team Builder" subtitle="Balanced teams generated from skills, interests, and experience." actions={
        <Button onClick={generate} className="bg-gradient-to-r from-primary to-secondary text-primary-foreground">
          <Sparkles className="mr-2 h-4 w-4" /> {generating ? "Generating…" : "Generate Teams"}
        </Button>
      } />

      {generating && (
        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="glass rounded-2xl p-5 animate-pulse">
              <div className="h-4 w-1/2 rounded bg-muted" />
              <div className="mt-4 space-y-2">
                {Array.from({ length: 4 }).map((__, k) => <div key={k} className="h-3 rounded bg-muted/60" />)}
              </div>
            </div>
          ))}
        </div>
      )}

      {generated && (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-2">
          {teams.map((t, i) => (
            <motion.div key={t.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className="glass rounded-2xl p-6">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Users2 className="h-4 w-4 text-primary" />
                    <h3 className="text-lg font-semibold">{t.name}</h3>
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">Domain · {t.domain}</div>
                </div>
                <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-medium text-accent">Optimized</span>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {t.members.map(m => (
                  <div key={m.name} className="flex items-center gap-2.5 rounded-lg border border-border bg-background/30 p-2.5">
                    <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-bold text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>{m.name[0]}</div>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-medium">{m.name}</div>
                      <div className="truncate text-[11px] text-muted-foreground">{m.role}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-around border-t border-border pt-5">
                <ScoreRing value={t.compatibility} label="Compatibility" color="oklch(0.65 0.22 285)" />
                <ScoreRing value={t.skillCoverage} label="Skill Coverage" color="oklch(0.6 0.2 250)" />
                <ScoreRing value={t.innovation} label="Innovation" color="oklch(0.72 0.17 165)" />
              </div>
              <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
                <Zap className="h-3.5 w-3.5 text-warning" /> Suggested mentor: senior {t.domain} engineer
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}