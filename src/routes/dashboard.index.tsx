import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, BarChart, Bar, CartesianGrid } from "recharts";
import { Users, FolderKanban, Gavel, ClipboardCheck, AlertTriangle, CheckCircle2, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/dashboard-shell";
import { stats, trendData, biasAlerts, projects, judges } from "@/lib/mock-data";

export const Route = createFileRoute("/dashboard/")({
  component: Overview,
});

function useCounter(target: number, duration = 900) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setV(Math.floor(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return v;
}

function StatCard({ icon: Icon, label, value, accent, delta }: any) {
  const counted = useCounter(value);
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <div className={`grid h-10 w-10 place-items-center rounded-xl ${accent}`}><Icon className="h-5 w-5" /></div>
        {delta && <span className="text-xs text-accent">{delta}</span>}
      </div>
      <div className="mt-4 text-3xl font-bold">{counted.toLocaleString()}{label.includes("%") ? "%" : ""}</div>
      <div className="mt-1 text-sm text-muted-foreground">{label}</div>
    </motion.div>
  );
}

function Overview() {
  return (
    <div>
      <PageHeader title="Overview" subtitle="A live pulse of your hackathon." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard icon={Users} label="Total Participants" value={stats.totalParticipants} accent="bg-primary/15 text-primary" delta="+12%" />
        <StatCard icon={FolderKanban} label="Projects Submitted" value={stats.projectsSubmitted} accent="bg-secondary/15 text-secondary" delta="+8%" />
        <StatCard icon={Gavel} label="Active Judges" value={stats.activeJudges} accent="bg-accent/15 text-accent" delta="100%" />
        <StatCard icon={ClipboardCheck} label="Evaluation %" value={stats.evaluationProgress} accent="bg-primary/15 text-primary" delta="+5%" />
        <StatCard icon={AlertTriangle} label="Bias Alerts" value={stats.biasAlerts} accent="bg-destructive/15 text-destructive" />
        <StatCard icon={CheckCircle2} label="Completion %" value={stats.completionRate} accent="bg-accent/15 text-accent" delta="+3%" />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="glass rounded-2xl p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Activity trends</h3>
              <p className="text-xs text-muted-foreground">Last 14 days</p>
            </div>
            <span className="flex items-center gap-1 text-xs text-accent"><TrendingUp className="h-3 w-3" /> Healthy</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.58 0.097 240)" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="oklch(0.58 0.097 240)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.62 0.13 175)" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="oklch(0.62 0.13 175)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="day" stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12, color: "var(--color-foreground)" }} />
                <Area type="monotone" dataKey="registrations" stroke="oklch(0.58 0.097 240)" fill="url(#g1)" strokeWidth={2} />
                <Area type="monotone" dataKey="evaluations" stroke="oklch(0.62 0.13 175)" fill="url(#g2)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-2xl p-5">
          <h3 className="font-semibold">Bias alerts</h3>
          <p className="text-xs text-muted-foreground">Live anomaly stream</p>
          <div className="mt-4 space-y-3">
            {biasAlerts.map(a => (
              <div key={a.id} className="rounded-lg border border-border bg-background/40 p-3">
                <div className="flex items-center gap-2 text-xs">
                  <span className={`h-2 w-2 rounded-full ${a.level === "high" ? "bg-destructive" : a.level === "medium" ? "bg-warning" : "bg-accent"}`} />
                  <span className="font-medium">{a.judge}</span>
                  <span className="ml-auto text-muted-foreground">{a.time}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{a.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="glass rounded-2xl p-5">
          <h3 className="font-semibold">Top projects (predicted)</h3>
          <div className="mt-4 space-y-3">
            {projects.slice(0, 5).map(p => (
              <div key={p.id} className="flex items-center gap-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/15 text-xs font-bold text-primary">
                  {p.name[0]}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{p.name}</div>
                  <div className="text-xs text-muted-foreground">{p.domain}</div>
                </div>
                <div className="shrink-0 text-sm font-semibold text-accent">{p.winProbability}%</div>
              </div>
            ))}
          </div>
        </div>
        <div className="glass rounded-2xl p-5">
          <h3 className="font-semibold">Judge activity</h3>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={judges.map(j => ({ name: j.name.split(" ")[0], evaluations: j.assigned }))}>
                <CartesianGrid stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12, color: "var(--color-foreground)" }} />
                <Bar dataKey="evaluations" fill="oklch(0.58 0.097 240)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}