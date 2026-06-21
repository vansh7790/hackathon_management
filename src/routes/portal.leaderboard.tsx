import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Trophy, TrendingUp, TrendingDown, Minus, Crown, Medal } from "lucide-react";
import { PortalHero } from "@/components/portal-shell";
import { projects } from "@/lib/mock-data";

export const Route = createFileRoute("/portal/leaderboard")({ component: Page });

const teamNames = ["Team Sigma","Team Nova","Team Alpha","Team Orbit","Team Quantum","Team Apex","Team Helix","Team Pulse","Team Vector","Team Drift","Team Echo","Team Forge"];
const statuses = ["Submitted","Submitted","In Review","Submitted","In Progress","Submitted","In Review","In Progress","Submitted","In Progress","Submitted","Submitted"];
const moves = [0, 2, 1, -1, 3, 0, -2, 1, 0, -1, 2, 0];

const rows = projects.slice(0, 12).map((p, i) => ({
  rank: i + 1,
  team: teamNames[i],
  project: p.name.split("—")[0].trim(),
  domain: p.domain,
  score: 98 - i * 2 - (i % 3),
  status: statuses[i],
  move: moves[i],
  mine: i === 2,
}));

function Page() {
  return (
    <div>
      <PortalHero title="Leaderboard" subtitle="Live winner-prediction rankings — updated as judges submit evaluations." />

      {/* Podium */}
      <div className="mb-8 grid items-end gap-4 sm:grid-cols-3">
        {[1, 0, 2].map((idx, pos) => {
          const r = rows[idx];
          const heights = ["h-32", "h-40", "h-28"];
          const tones = ["from-secondary to-secondary/40", "from-primary to-primary/60", "from-warning/60 to-warning/30"];
          const icons = [Medal, Crown, Medal];
          const Icon = icons[pos];
          return (
            <motion.div key={r.team} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: pos * 0.1 }} className="text-center">
              <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-full bg-card shadow ring-4 ring-card">
                <Icon className={`h-7 w-7 ${idx === 0 ? "text-warning" : idx === 1 ? "text-muted-foreground" : "text-warning/70"}`} />
              </div>
              <div className="text-sm font-semibold">{r.team}</div>
              <div className="text-xs text-muted-foreground">{r.project}</div>
              <div className="mt-1 text-lg font-bold text-primary">{r.score}</div>
              <div className={`mt-3 rounded-t-2xl bg-gradient-to-b ${tones[pos]} ${heights[pos]} grid place-items-center text-2xl font-bold text-primary-foreground`}>
                #{r.rank}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <th className="px-4 py-3 w-16">Rank</th>
              <th className="px-4 py-3">Team</th>
              <th className="px-4 py-3">Project</th>
              <th className="px-4 py-3 hidden md:table-cell">Domain</th>
              <th className="px-4 py-3 text-right">Score</th>
              <th className="px-4 py-3 hidden sm:table-cell">Status</th>
              <th className="px-4 py-3 w-12"></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <motion.tr key={r.team} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.02 }}
                className={`border-b border-border last:border-0 ${r.mine ? "bg-primary/5" : "hover:bg-muted/40"}`}>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    {r.rank <= 3 ? <Trophy className={`h-4 w-4 ${r.rank === 1 ? "text-warning" : r.rank === 2 ? "text-muted-foreground" : "text-warning/70"}`} /> : <span className="text-sm font-bold text-muted-foreground">#{r.rank}</span>}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{r.team.split(" ")[1][0]}</div>
                    <div className="text-sm font-medium">{r.team}{r.mine && <span className="ml-2 text-[10px] text-primary">(You)</span>}</div>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-muted-foreground">{r.project}</td>
                <td className="px-4 py-3 hidden md:table-cell"><span className="rounded-md bg-secondary/40 px-2 py-0.5 text-[11px] text-secondary-foreground">{r.domain}</span></td>
                <td className="px-4 py-3 text-right">
                  <div className="text-sm font-bold text-primary">{r.score}</div>
                </td>
                <td className="px-4 py-3 hidden sm:table-cell">
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium ${r.status === "Submitted" ? "bg-accent/15 text-accent" : r.status === "In Review" ? "bg-primary/10 text-primary" : "bg-warning/15 text-warning"}`}>
                    <span className="h-1.5 w-1.5 rounded-full bg-current" /> {r.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {r.move > 0 ? <span className="inline-flex items-center text-xs text-accent"><TrendingUp className="h-3 w-3" /> {r.move}</span> :
                   r.move < 0 ? <span className="inline-flex items-center text-xs text-destructive"><TrendingDown className="h-3 w-3" /> {Math.abs(r.move)}</span> :
                   <Minus className="h-3 w-3 text-muted-foreground" />}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}