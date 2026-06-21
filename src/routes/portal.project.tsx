import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Rocket, CheckCircle2, Circle, Clock, FileText, Github, ExternalLink, Upload } from "lucide-react";
import { PortalHero } from "@/components/portal-shell";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/portal/project")({ component: Page });

const checklist = [
  { label: "Project description", done: true },
  { label: "Problem statement", done: true },
  { label: "Tech stack defined", done: true },
  { label: "GitHub repository linked", done: true },
  { label: "Demo video uploaded", done: false },
  { label: "Slide deck submitted", done: false },
  { label: "Live demo URL", done: false },
];

function Page() {
  const done = checklist.filter(c => c.done).length;
  const pct = Math.round((done / checklist.length) * 100);

  return (
    <div>
      <PortalHero title="My Project" subtitle="MindBloom — AI Mental Health Co-Pilot" actions={
        <Button className="bg-primary text-primary-foreground"><Upload className="mr-2 h-4 w-4" /> Submit Update</Button>
      } />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main */}
        <div className="space-y-6 lg:col-span-2">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-md bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">Healthcare</span>
                <h2 className="mt-2 text-2xl font-bold">MindBloom</h2>
                <p className="text-sm text-muted-foreground">AI mental-health co-pilot for students</p>
              </div>
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-secondary/40 text-primary"><Rocket className="h-6 w-6" /></div>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Section title="Problem Statement">
                Students lack confidential, 24/7 mental health support. Long waitlists at counseling centers
                leave many without help when they need it most.
              </Section>
              <Section title="Description">
                MindBloom is a privacy-first AI companion offering guided journaling, mood tracking, evidence-based
                CBT exercises, and crisis triage — escalating to humans only when needed.
              </Section>
            </div>

            <div className="mt-6">
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Tech Stack</div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {["React","TypeScript","FastAPI","PyTorch","PostgreSQL","Redis","Docker"].map(t => (
                  <span key={t} className="rounded-md border border-border bg-background px-2.5 py-1 text-xs">{t}</span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <a className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs hover:bg-muted" href="#"><Github className="h-3.5 w-3.5" /> github.com/team-alpha/mindbloom</a>
              <a className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs hover:bg-muted" href="#"><ExternalLink className="h-3.5 w-3.5" /> Live preview</a>
              <a className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs hover:bg-muted" href="#"><FileText className="h-3.5 w-3.5" /> Pitch deck</a>
            </div>
          </motion.div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <h3 className="font-semibold">Team Members</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                { n: "Aarav Patel", r: "Frontend Lead" },
                { n: "Maya Chen", r: "AI Engineer · You" },
                { n: "Liam Garcia", r: "ML / Backend" },
                { n: "Sofia Kim", r: "Product & Design" },
              ].map(m => (
                <div key={m.n} className="flex items-center gap-3 rounded-xl border border-border bg-background p-3">
                  <div className="grid h-9 w-9 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{m.n.split(" ").map(s => s[0]).join("")}</div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium">{m.n}</div>
                    <div className="truncate text-xs text-muted-foreground">{m.r}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Side */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-baseline justify-between">
              <h3 className="font-semibold">Submission Progress</h3>
              <div className="text-2xl font-bold text-primary">{pct}%</div>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
              <motion.div className="h-full bg-primary" initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1 }} />
            </div>
            <div className="mt-2 flex items-center gap-1.5 text-xs text-warning"><Clock className="h-3 w-3" /> Due in 3 days 12 hours</div>

            <ul className="mt-5 space-y-2.5">
              {checklist.map(c => (
                <li key={c.label} className="flex items-center gap-2.5 text-sm">
                  {c.done ? <CheckCircle2 className="h-4 w-4 text-accent" /> : <Circle className="h-4 w-4 text-muted-foreground" />}
                  <span className={c.done ? "" : "text-muted-foreground"}>{c.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <h3 className="font-semibold">Submission Status</h3>
            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-warning/15 px-3 py-1 text-xs font-medium text-warning">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-warning" /> In Progress
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Mid-build check-in completed. Final submission opens Mar 16, 09:00.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{title}</div>
      <p className="mt-2 text-sm leading-relaxed">{children}</p>
    </div>
  );
}