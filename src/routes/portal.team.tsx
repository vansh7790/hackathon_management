import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Users, Crown, MessageCircle, Sparkles, Award } from "lucide-react";
import { PortalHero } from "@/components/portal-shell";
import { teams } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/portal/team")({ component: Page });

const myTeam = teams[0];
const memberSkills: Record<string, string[]> = {
  "Aarav Patel": ["React", "TypeScript", "Tailwind", "Next.js"],
  "Maya Chen": ["Python", "PyTorch", "FastAPI", "LangChain"],
  "Liam Garcia": ["TensorFlow", "MLOps", "Docker"],
  "Sofia Kim": ["Figma", "UX Research", "Prototyping"],
};

function Page() {
  return (
    <div>
      <PortalHero title="My Team" subtitle={`${myTeam.name} · ${myTeam.domain}`} actions={
        <Button className="bg-primary text-primary-foreground"><MessageCircle className="mr-2 h-4 w-4" /> Open Chat</Button>
      } />

      {/* Team scores */}
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <ScoreCard label="Team Compatibility" value={myTeam.compatibility} tone="primary" />
        <ScoreCard label="Skill Coverage" value={myTeam.skillCoverage} tone="secondary" />
        <ScoreCard label="Innovation Score" value={myTeam.innovation} tone="accent" />
      </div>

      {/* Members */}
      <div className="grid gap-4 md:grid-cols-2">
        {myTeam.members.map((m, i) => (
          <motion.div key={m.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-primary text-base font-bold text-primary-foreground">{m.name.split(" ").map(n => n[0]).join("")}</div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <div className="truncate text-sm font-semibold">{m.name}</div>
                  {i === 0 && <Crown className="h-3.5 w-3.5 text-warning" />}
                </div>
                <div className="truncate text-xs text-muted-foreground">{m.role}</div>
              </div>
              <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-medium text-accent">Active</span>
            </div>
            <div className="mt-4">
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Top Skills</div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {(memberSkills[m.name] ?? ["Web", "AI", "Cloud"]).map(s => (
                  <span key={s} className="rounded-md border border-border bg-background px-2 py-0.5 text-[11px]">{s}</span>
                ))}
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-3 text-center text-xs">
              <Stat label="Commits" value={12 + i * 3} />
              <Stat label="Tasks" value={8 - i} />
              <Stat label="Match" value={`${88 + i * 2}%`} />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-primary/30 bg-card p-5 shadow-sm">
        <div className="flex items-center gap-2 text-sm font-semibold"><Sparkles className="h-4 w-4 text-primary" /> AI Team Insight</div>
        <p className="mt-2 text-sm text-muted-foreground">Your team has <strong className="text-foreground">strong ML + frontend coverage</strong> but light DevOps experience. Consider adding a mentor with Kubernetes background, or schedule a 30-min knowledge share with Team Quantum.</p>
      </div>
    </div>
  );
}

function ScoreCard({ label, value, tone }: { label: string; value: number; tone: "primary" | "secondary" | "accent" }) {
  const toneMap = { primary: "text-primary bg-primary/10", secondary: "text-secondary-foreground bg-secondary/40", accent: "text-accent bg-accent/10" } as const;
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className={`grid h-9 w-9 place-items-center rounded-lg ${toneMap[tone]}`}><Award className="h-4 w-4" /></div>
        <span className="text-xs text-accent">Excellent</span>
      </div>
      <div className="mt-4 text-3xl font-bold">{value}<span className="text-base text-muted-foreground">/100</span></div>
      <div className="mt-1 text-xs text-muted-foreground">{label}</div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
        <motion.div className="h-full bg-primary" initial={{ width: 0 }} animate={{ width: `${value}%` }} transition={{ duration: 0.8 }} />
      </div>
    </div>
  );
}
function Stat({ label, value }: { label: string; value: any }) {
  return <div><div className="font-bold text-primary">{value}</div><div className="text-muted-foreground">{label}</div></div>;
}