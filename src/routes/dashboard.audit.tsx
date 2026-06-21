import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ScrollText, Filter, Download, MessageSquare } from "lucide-react";
import { PageHeader } from "@/components/dashboard-shell";
import { auditLog } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/dashboard/audit")({ component: Page });

function Page() {
  return (
    <div>
      <PageHeader title="Audit Logs" subtitle="Every reviewer action, cryptographically logged." actions={
        <div className="flex gap-2">
          <Button variant="outline"><Filter className="mr-2 h-4 w-4" /> Filter</Button>
          <Button variant="outline"><Download className="mr-2 h-4 w-4" /> Export CSV</Button>
        </div>
      } />

      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        {[
          { l: "Total events", v: auditLog.length },
          { l: "Reviewers active", v: 7 },
          { l: "Teams scored", v: 12 },
          { l: "Avg score", v: Math.round(auditLog.reduce((s, a) => s + a.score, 0) / auditLog.length) },
        ].map(s => (
          <div key={s.l} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="text-xs text-muted-foreground">{s.l}</div>
            <div className="mt-2 text-2xl font-bold">{s.v}</div>
          </div>
        ))}
      </div>

      <div className="mb-4 max-w-md">
        <Input placeholder="Search by reviewer, team, or project…" />
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-2 text-sm font-semibold">
          <ScrollText className="h-4 w-4 text-primary" /> Activity timeline
        </div>
        <ol className="relative ml-3 border-l border-border">
          {auditLog.map((a, i) => (
            <motion.li key={a.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: Math.min(i, 12) * 0.03 }}
              className="relative mb-6 ml-6">
              <span className="absolute -left-[31px] grid h-6 w-6 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                {a.reviewer.split(" ").map(n => n[0]).join("").slice(0,2)}
              </span>
              <div className="rounded-xl border border-border bg-background p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-sm">
                    <span className="font-semibold">{a.reviewer}</span>
                    <span className="text-muted-foreground"> scored </span>
                    <span className="font-semibold">{a.team}</span>
                    <span className="text-muted-foreground"> on </span>
                    <span className="font-medium">{a.project}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-primary/10 px-3 py-0.5 text-xs font-semibold text-primary">{a.score} / 100</span>
                    <span className="text-[11px] text-muted-foreground">{new Date(a.timestamp).toLocaleString()}</span>
                  </div>
                </div>
                <div className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
                  <MessageSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                  <p>{a.comment}</p>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}