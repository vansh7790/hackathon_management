import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/dashboard-shell";
import { evaluations, judges, projects } from "@/lib/mock-data";

export const Route = createFileRoute("/dashboard/evaluations")({ component: Page });

function Page() {
  const recent = evaluations.slice(0, 20);
  return (
    <div>
      <PageHeader title="Evaluations" subtitle="Every score, scored." />
      <div className="glass overflow-hidden rounded-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-background/40 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-5 py-3 text-left">Project</th>
                <th className="px-5 py-3 text-left">Judge</th>
                <th className="px-5 py-3 text-right">Innovation</th>
                <th className="px-5 py-3 text-right">Technical</th>
                <th className="px-5 py-3 text-right">Impact</th>
                <th className="px-5 py-3 text-right">Presentation</th>
                <th className="px-5 py-3 text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((e, i) => {
                const j = judges.find(x => x.id === e.judgeId)!;
                const p = projects.find(x => x.id === e.projectId)!;
                const total = Math.round((e.innovation + e.technical + e.impact + e.presentation) / 4);
                return (
                  <motion.tr key={e.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.02 }} className="border-b border-border/50 hover:bg-background/30">
                    <td className="px-5 py-3 font-medium">{p.name}</td>
                    <td className="px-5 py-3 text-muted-foreground">{j.name}</td>
                    <td className="px-5 py-3 text-right">{e.innovation}</td>
                    <td className="px-5 py-3 text-right">{e.technical}</td>
                    <td className="px-5 py-3 text-right">{e.impact}</td>
                    <td className="px-5 py-3 text-right">{e.presentation}</td>
                    <td className="px-5 py-3 text-right font-bold text-accent">{total}</td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}