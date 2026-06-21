import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Eye, ClipboardCheck, CheckCircle2, Clock } from "lucide-react";
import { JudgePageHeader } from "@/components/judge-shell";
import { projects } from "@/lib/mock-data";
import { useState } from "react";

export const Route = createFileRoute("/judge/projects")({ component: Page });

const teamNames = ["Team Alpha","Team Nova","Team Orbit","Team Quantum","Team Pulse","Team Echo","Team Vertex","Team Lumen","Team Apex","Team Forge","Team Cipher","Team Halo"];
const assigned = projects.slice(0, 12).map((p, i) => ({ ...p, team: teamNames[i], evaluated: i < 7 }));

function Page() {
  const [filter, setFilter] = useState<"all" | "pending" | "done">("all");
  const list = assigned.filter(p => filter === "all" ? true : filter === "pending" ? !p.evaluated : p.evaluated);
  return (
    <div>
      <JudgePageHeader
        title="Assigned Projects"
        subtitle="Review and evaluate the projects assigned to you for this round."
        actions={
          <div className="flex items-center gap-1 rounded-lg border border-border bg-card p-1">
            {[{k:"all",l:"All"},{k:"pending",l:"Pending"},{k:"done",l:"Reviewed"}].map(t => (
              <button key={t.k} onClick={() => setFilter(t.k as any)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${filter === t.k ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"}`}>
                {t.l}
              </button>
            ))}
          </div>
        }
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {list.map((p, i) => (
          <motion.div key={p.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
            className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{p.domain}</div>
                <h3 className="mt-1 text-sm font-semibold leading-snug">{p.name}</h3>
                <div className="mt-0.5 text-xs text-muted-foreground">{p.team}</div>
              </div>
              {p.evaluated ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-medium text-accent">
                  <CheckCircle2 className="h-3 w-3" /> Reviewed
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-orange-500/10 px-2 py-0.5 text-[10px] font-medium text-orange-500">
                  <Clock className="h-3 w-3" /> Pending
                </span>
              )}
            </div>
            <p className="mt-3 line-clamp-3 text-xs text-muted-foreground">{p.problem}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {p.technologies.slice(0, 5).map(t => (
                <span key={t} className="rounded-md bg-secondary/40 px-2 py-0.5 text-[10px] font-medium text-secondary-foreground">{t}</span>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 border-t border-border pt-3">
              <button className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-border bg-background px-3 py-2 text-xs font-medium hover:bg-muted">
                <Eye className="h-3.5 w-3.5" /> View Project
              </button>
              <Link to="/judge/evaluate/$id" params={{ id: p.id }}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-primary px-3 py-2 text-xs font-medium text-primary-foreground hover:opacity-90">
                <ClipboardCheck className="h-3.5 w-3.5" /> {p.evaluated ? "Edit Review" : "Evaluate"}
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}