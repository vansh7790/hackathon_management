import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Sparkles, TrendingUp, AlertTriangle, Lightbulb, Wrench, Award } from "lucide-react";
import { PageHeader } from "@/components/dashboard-shell";
import { projects } from "@/lib/mock-data";

export const Route = createFileRoute("/dashboard/projects")({ component: Page });

function Page() {
  const [open, setOpen] = useState<string | null>(projects[0].id);
  return (
    <div>
      <PageHeader title="Projects" subtitle="AI-generated feedback for every submission." />
      <div className="space-y-3">
        {projects.map((p, i) => {
          const isOpen = open === p.id;
          return (
            <motion.div key={p.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i, 10) * 0.03 }}
              className="glass rounded-2xl">
              <button onClick={() => setOpen(isOpen ? null : p.id)} className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 p-5 text-left">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-primary/15 px-2 py-0.5 text-[10px] font-medium text-primary">{p.domain}</span>
                    <span className="text-xs text-muted-foreground">Score · {p.score}</span>
                  </div>
                  <h3 className="mt-1.5 truncate text-base font-semibold">{p.name}</h3>
                  <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">{p.description}</p>
                </div>
                <div className="shrink-0 flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground">Win Prob.</div>
                    <div className="text-sm font-bold text-accent">{p.winProbability}%</div>
                  </div>
                  <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </div>
              </button>
              <AnimatePresence>
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden border-t border-border">
                    <div className="grid gap-4 p-5 md:grid-cols-2 lg:grid-cols-3">
                      <FB icon={Award} title="Strengths" color="text-accent" items={[
                        "Clear problem framing for " + p.domain.toLowerCase() + " users",
                        "Strong technical execution using " + p.technologies.slice(0,2).join(" + "),
                        "Polished demo with intuitive UX",
                      ]} />
                      <FB icon={AlertTriangle} title="Weaknesses" color="text-warning" items={[
                        "Scalability untested beyond pilot",
                        "Limited validation data",
                        "Onboarding friction in step 2",
                      ]} />
                      <FB icon={Lightbulb} title="Suggestions" color="text-secondary" items={[
                        "Add benchmark vs. existing solutions",
                        "Quantify impact with measurable KPIs",
                        "Demo edge cases to judges",
                      ]} />
                      <FB icon={Wrench} title="Improvement Areas" color="text-primary" items={["Architecture diagram", "Cost model", "Failure handling"]} />
                      <FB icon={Sparkles} title="Innovation Analysis" color="text-primary" items={[
                        "Novel combination of " + p.technologies[0] + " and " + (p.technologies[1] ?? "ML"),
                        "Differentiated UX angle",
                      ]} />
                      <FB icon={TrendingUp} title="Technical Analysis" color="text-accent" items={[
                        "Codebase complexity: moderate",
                        "Performance budget healthy",
                        "Security posture: needs review",
                      ]} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function FB({ icon: Icon, title, color, items }: any) {
  return (
    <div className="rounded-xl border border-border bg-background/40 p-4">
      <div className="flex items-center gap-2 text-sm font-medium"><Icon className={`h-4 w-4 ${color}`} />{title}</div>
      <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
        {items.map((it: string, i: number) => <li key={i} className="flex gap-2"><span className={color}>•</span>{it}</li>)}
      </ul>
    </div>
  );
}