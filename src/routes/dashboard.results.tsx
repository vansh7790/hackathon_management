import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Trophy, Medal, Award } from "lucide-react";
import { PageHeader } from "@/components/dashboard-shell";
import { projects } from "@/lib/mock-data";

export const Route = createFileRoute("/dashboard/results")({ component: Page });

function Page() {
  const ranked = [...projects].sort((a, b) => b.winProbability - a.winProbability);
  const [first, second, third] = ranked;

  return (
    <div>
      <PageHeader title="Results" subtitle="Live winner prediction + final podium." />

      {/* Podium */}
      <div className="glass mb-6 rounded-2xl p-6">
        <h3 className="mb-6 text-center font-semibold">Predicted Podium</h3>
        <div className="mx-auto grid max-w-3xl grid-cols-3 items-end gap-4">
          {[
            { p: second, h: "h-32", place: 2, icon: Medal, color: "from-secondary to-secondary/60" },
            { p: first, h: "h-44", place: 1, icon: Trophy, color: "from-primary to-primary-glow" },
            { p: third, h: "h-24", place: 3, icon: Award, color: "from-accent to-accent/60" },
          ].map(({ p, h, place, icon: Icon }, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.2 }} className="flex flex-col items-center">
              <div className="mb-3 text-center">
                <Icon className={`mx-auto h-6 w-6 ${place === 1 ? "text-warning" : place === 2 ? "text-secondary" : "text-accent"}`} />
                <div className="mt-2 text-xs font-medium">{p.name.split("—")[0].trim()}</div>
                <div className="text-[10px] text-muted-foreground">{p.winProbability}%</div>
              </div>
              <div className={`w-full rounded-t-xl ${h} grid place-items-center text-2xl font-bold text-primary-foreground`} style={{ background: place === 1 ? "var(--gradient-primary)" : place === 2 ? "oklch(0.5 0.15 250)" : "oklch(0.55 0.13 165)" }}>
                {place}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Live probability bars */}
      <div className="glass rounded-2xl p-5">
        <h3 className="font-semibold">Winning probability · live</h3>
        <p className="text-xs text-muted-foreground">Updated continuously as evaluations come in.</p>
        <div className="mt-5 space-y-3">
          {ranked.slice(0, 10).map((p, i) => (
            <div key={p.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
              <div className="min-w-0">
                <div className="flex items-center justify-between">
                  <span className="truncate text-sm font-medium">{p.name}</span>
                  <span className="ml-2 shrink-0 text-xs text-muted-foreground">{p.domain}</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${p.winProbability}%` }} transition={{ duration: 1, delay: i * 0.05 }}
                    className="h-full" style={{ background: i === 0 ? "var(--gradient-primary)" : "oklch(0.6 0.2 250)" }} />
                </div>
              </div>
              <div className="shrink-0 w-12 text-right text-sm font-bold text-accent">{p.winProbability}%</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}