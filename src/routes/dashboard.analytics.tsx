import { createFileRoute } from "@tanstack/react-router";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { PageHeader } from "@/components/dashboard-shell";
import { trendData, judges, domains, projects } from "@/lib/mock-data";

export const Route = createFileRoute("/dashboard/analytics")({ component: Page });

const palette = ["oklch(0.65 0.22 285)", "oklch(0.6 0.2 250)", "oklch(0.72 0.17 165)", "oklch(0.78 0.17 75)", "oklch(0.65 0.23 25)", "oklch(0.55 0.18 320)"];

function Page() {
  const domainData = domains.map((d, i) => ({ name: d, value: projects.filter(p => p.domain === d).length || 1, color: palette[i] }));
  const judgeAct = judges.map(j => ({ name: j.name.split(" ")[0], evals: j.assigned }));

  return (
    <div>
      <PageHeader title="Analytics" subtitle="Real-time KPIs for organizers." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { l: "Registration velocity", v: "+18/day", s: "text-accent" },
          { l: "Engagement score", v: "92", s: "text-primary" },
          { l: "Submission rate", v: "94%", s: "text-secondary" },
          { l: "Avg. judge time", v: "6.2m", s: "text-warning" },
        ].map(k => (
          <div key={k.l} className="glass rounded-2xl p-5">
            <div className="text-xs text-muted-foreground">{k.l}</div>
            <div className={`mt-2 text-2xl font-bold ${k.s}`}>{k.v}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card title="Registration trends">
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={trendData}>
              <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="oklch(0.65 0.22 285)" stopOpacity={0.6} /><stop offset="100%" stopColor="oklch(0.65 0.22 285)" stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid stroke="oklch(1 0 0 / 0.05)" vertical={false} />
              <XAxis dataKey="day" stroke="oklch(0.6 0 0)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="oklch(0.6 0 0)" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tt} />
              <Area type="monotone" dataKey="registrations" stroke="oklch(0.65 0.22 285)" fill="url(#ag)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
        <Card title="Evaluation progress">
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={trendData}>
              <CartesianGrid stroke="oklch(1 0 0 / 0.05)" vertical={false} />
              <XAxis dataKey="day" stroke="oklch(0.6 0 0)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="oklch(0.6 0 0)" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tt} />
              <Line type="monotone" dataKey="evaluations" stroke="oklch(0.72 0.17 165)" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="submissions" stroke="oklch(0.6 0.2 250)" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
        <Card title="Judge activity">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={judgeAct}>
              <CartesianGrid stroke="oklch(1 0 0 / 0.05)" vertical={false} />
              <XAxis dataKey="name" stroke="oklch(0.6 0 0)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="oklch(0.6 0 0)" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tt} />
              <Bar dataKey="evals" fill="oklch(0.65 0.22 285)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card title="Submissions by domain">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Tooltip contentStyle={tt} />
              <Pie data={domainData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90} paddingAngle={3}>
                {domainData.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            {domainData.map(d => <div key={d.name} className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded" style={{ background: d.color }} />{d.name}</div>)}
          </div>
        </Card>
      </div>
    </div>
  );
}

const tt = { background: "oklch(0.21 0.025 270)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 };
function Card({ title, children }: any) {
  return <div className="glass rounded-2xl p-5"><h3 className="mb-2 font-semibold">{title}</h3>{children}</div>;
}