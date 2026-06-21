import { createFileRoute } from "@tanstack/react-router";
import { JudgePageHeader } from "@/components/judge-shell";
import { useAuth } from "@/lib/auth-store";
import { Award, Briefcase, Mail, MapPin, Sparkles } from "lucide-react";

export const Route = createFileRoute("/judge/profile")({ component: Page });

function Page() {
  const user = useAuth();
  const expertise = ["AI/ML", "Healthcare Tech", "Product Strategy", "Research"];
  return (
    <div>
      <JudgePageHeader title="Profile" subtitle="Your judging profile and credentials." />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent text-2xl font-bold text-primary-foreground">
            {user?.name?.[0] ?? "J"}
          </div>
          <h3 className="mt-4 text-lg font-semibold">{user?.name ?? "Judge"}</h3>
          <p className="text-sm text-muted-foreground">Lead Evaluator · AI & Healthcare</p>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground"><Mail className="h-4 w-4" /> {user?.email ?? "judge@hackmind.ai"}</div>
            <div className="flex items-center gap-2 text-muted-foreground"><Briefcase className="h-4 w-4" /> Director of AI Research · NovaLabs</div>
            <div className="flex items-center gap-2 text-muted-foreground"><MapPin className="h-4 w-4" /> Zurich, Switzerland</div>
          </div>
          <div className="mt-5">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Expertise</div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {expertise.map(e => <span key={e} className="rounded-md bg-primary/10 px-2 py-0.5 text-xs text-primary">{e}</span>)}
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { l: "Hackathons Judged", v: 24, i: Award },
              { l: "Projects Reviewed", v: 312, i: Sparkles },
              { l: "Avg Review Score", v: "4.8/5", i: Award },
            ].map(k => (
              <div key={k.l} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{k.l}</div>
                  <k.i className="h-4 w-4 text-primary" />
                </div>
                <div className="mt-3 text-2xl font-bold">{k.v}</div>
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <h3 className="text-sm font-semibold">Bio</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              15+ years bridging machine learning research and applied healthcare. Previously led ML platforms at major
              MedTech firms; currently directs applied AI at NovaLabs and judges international hackathons including
              HackMIT, ETH Global, and Stanford TreeHacks.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}