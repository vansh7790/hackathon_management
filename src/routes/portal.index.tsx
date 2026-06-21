import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, Trophy, Rocket, Users, Bell, Sparkles, Calendar } from "lucide-react";
import { PortalHero } from "@/components/portal-shell";
import { useAuth } from "@/lib/auth-store";

export const Route = createFileRoute("/portal/")({ component: Page });

const milestones = [
  { label: "Registration", done: true, date: "Mar 02" },
  { label: "Team Formation", done: true, date: "Mar 05" },
  { label: "Idea Submission", done: true, date: "Mar 08" },
  { label: "Mid-Build Check-in", done: false, date: "Mar 14", current: true },
  { label: "Final Submission", done: false, date: "Mar 17" },
  { label: "Demo & Judging", done: false, date: "Mar 18" },
];

function Page() {
  const user = useAuth();
  const progress = 65;
  return (
    <div>
      <PortalHero title={`Welcome back, ${user?.name?.split(" ")[0] ?? "Maya"} 👋`} subtitle="Here's everything happening at Dell Innovate 2026." />

      {/* Hero card */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="absolute inset-0 opacity-60" style={{ background: "var(--gradient-hero)" }} />
        <div className="relative grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              <Sparkles className="h-3 w-3" /> Hackathon live · 3d 12h remaining
            </div>
            <h2 className="mt-3 text-2xl font-bold">Dell Innovate 2026 — Build the Future</h2>
            <p className="mt-1 max-w-xl text-sm text-muted-foreground">Your project <strong className="text-foreground">MindBloom</strong> is on track. Submit your mid-build update by Friday to stay eligible for the Innovation Award.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link to="/portal/project" className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"><Rocket className="h-4 w-4" /> Open Project</Link>
              <Link to="/portal/team" className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm hover:bg-muted"><Users className="h-4 w-4" /> View Team</Link>
            </div>
          </div>
          <div className="grid place-items-center">
            <Ring value={progress} />
          </div>
        </div>
      </motion.div>

      {/* Quick stats */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Users, label: "Team Members", value: "4 / 4", tone: "text-primary", bg: "bg-primary/10" },
          { icon: Trophy, label: "Current Rank", value: "#3", tone: "text-accent", bg: "bg-accent/10" },
          { icon: Calendar, label: "Days Left", value: "3", tone: "text-warning", bg: "bg-warning/15" },
          { icon: Bell, label: "New Updates", value: "5", tone: "text-primary", bg: "bg-primary/10" },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className={`grid h-10 w-10 place-items-center rounded-xl ${s.bg} ${s.tone}`}><s.icon className="h-5 w-5" /></div>
            <div className="mt-4 text-2xl font-bold">{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Milestones timeline */}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm lg:col-span-2">
          <h3 className="font-semibold">Your Hackathon Journey</h3>
          <p className="text-xs text-muted-foreground">Track milestones from registration to demo day.</p>
          <ol className="mt-6 space-y-1">
            {milestones.map((m, i) => (
              <li key={m.label} className="relative grid grid-cols-[24px_1fr_auto] items-center gap-4 py-2">
                <div className="relative flex flex-col items-center">
                  <div className={`grid h-6 w-6 place-items-center rounded-full ${m.done ? "bg-accent text-accent-foreground" : m.current ? "bg-primary text-primary-foreground ring-4 ring-primary/20" : "bg-muted text-muted-foreground"}`}>
                    {m.done ? <CheckCircle2 className="h-4 w-4" /> : <Clock className="h-3 w-3" />}
                  </div>
                  {i < milestones.length - 1 && <div className={`absolute top-6 h-8 w-0.5 ${m.done ? "bg-accent" : "bg-border"}`} />}
                </div>
                <div>
                  <div className={`text-sm font-medium ${m.current ? "text-primary" : ""}`}>{m.label}</div>
                  {m.current && <div className="text-xs text-muted-foreground">Submit your check-in by EOD</div>}
                </div>
                <div className="text-xs text-muted-foreground">{m.date}</div>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h3 className="font-semibold">Announcements</h3>
          <div className="mt-4 space-y-3">
            {[
              { t: "Mentor office hours open", d: "Drop in 2–4pm at the Dell booth.", time: "1h ago" },
              { t: "Workshop: GenAI on Edge", d: "Auditorium B · 6pm", time: "3h ago" },
              { t: "Team Alpha climbed to #3", d: "Keep pushing! Final submission Friday.", time: "yesterday" },
            ].map((n, i) => (
              <div key={i} className="rounded-xl border border-border bg-background p-3">
                <div className="text-sm font-medium">{n.t}</div>
                <div className="mt-0.5 text-xs text-muted-foreground">{n.d}</div>
                <div className="mt-2 text-[10px] uppercase tracking-wider text-muted-foreground">{n.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Ring({ value }: { value: number }) {
  const r = 48, c = 2 * Math.PI * r;
  return (
    <div className="relative h-32 w-32">
      <svg className="h-full w-full -rotate-90">
        <circle cx="64" cy="64" r={r} fill="none" stroke="var(--color-border)" strokeWidth="10" />
        <motion.circle cx="64" cy="64" r={r} fill="none" stroke="var(--color-primary)" strokeWidth="10" strokeLinecap="round"
          initial={{ strokeDasharray: c, strokeDashoffset: c }}
          animate={{ strokeDashoffset: c - (c * value) / 100 }}
          transition={{ duration: 1.2, ease: "easeOut" }} />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <div className="text-2xl font-bold">{value}%</div>
          <div className="text-[10px] text-muted-foreground">Complete</div>
        </div>
      </div>
    </div>
  );
}