import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Sparkles, UserPlus, Pencil, Eye } from "lucide-react";
import { PageHeader } from "@/components/dashboard-shell";
import { judges } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/dashboard/judges")({ component: Page });

const orgs = ["Dell Technologies","Microsoft","Stripe","OpenAI","Anthropic","Vercel","Linear","Y Combinator","Sequoia","a16z"];
const industries = ["Enterprise SaaS","Cloud Infrastructure","Payments","AI Research","Developer Tools","Healthcare AI","Fintech","Sustainability","EdTech","Hardware"];

function Page() {
  return (
    <div>
      <PageHeader title="Reviewer Management" subtitle="Manage your reviewer panel and track availability." actions={
        <div className="flex gap-2">
          <Button variant="outline"><Sparkles className="mr-2 h-4 w-4" /> Invite by AI suggestion</Button>
          <Button className="bg-primary text-primary-foreground"><UserPlus className="mr-2 h-4 w-4" /> Create reviewer</Button>
        </div>
      } />

      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        {[
          { l: "Reviewers", v: judges.length },
          { l: "Currently available", v: judges.filter(j => j.availability !== "Limited").length },
          { l: "Avg load", v: Math.round(judges.reduce((s, j) => s + j.assigned, 0) / judges.length) },
          { l: "Domains covered", v: 6 },
        ].map(s => (
          <div key={s.l} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="text-xs text-muted-foreground">{s.l}</div>
            <div className="mt-2 text-2xl font-bold">{s.v}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {judges.map((j, i) => {
          const loadPct = Math.min(100, (j.assigned / 10) * 100);
          return (
            <motion.div key={j.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
              className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-sm font-bold text-primary-foreground">{j.name.split(" ").map(n => n[0]).join("")}</div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold">{j.name}</div>
                  <div className="truncate text-xs text-muted-foreground">{orgs[i % orgs.length]} · {industries[i % industries.length]}</div>
                </div>
                <AvailabilityPill v={j.availability} />
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-2 text-xs">
                <Detail label="Expertise" value={j.expertise.slice(0,2).join(", ")} />
                <Detail label="Experience" value={`${8 + (i % 12)} yrs`} />
              </dl>

              <div className="mt-4">
                <div className="mb-1 flex justify-between text-[11px]"><span className="text-muted-foreground">Current load</span><span className="font-medium">{j.assigned} projects</span></div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <div className={`h-full ${loadPct > 70 ? "bg-warning" : "bg-primary"}`} style={{ width: `${loadPct}%` }} />
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <Button size="sm" variant="outline" className="h-8 flex-1"><Pencil className="mr-1.5 h-3.5 w-3.5" /> Edit</Button>
                <Button size="sm" variant="outline" className="h-8 flex-1"><Eye className="mr-1.5 h-3.5 w-3.5" /> Assignments</Button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function AvailabilityPill({ v }: { v: "Full" | "Partial" | "Limited" }) {
  const map = { Full: "bg-accent/10 text-accent", Partial: "bg-warning/10 text-warning", Limited: "bg-muted text-muted-foreground" };
  return <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium ${map[v]}`}>{v}</span>;
}
function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-background p-2.5">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-0.5 truncate font-medium">{value}</div>
    </div>
  );
}