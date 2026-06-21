import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Brain, Sparkles, ArrowRight, ArrowLeft, Rocket, Users, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { setUser } from "@/lib/auth-store";

export const Route = createFileRoute("/join")({
  head: () => ({ meta: [{ title: "Join the Hackathon — HackMind AI" }] }),
  component: Join,
});

function Join() {
  const nav = useNavigate();
  const start = () => {
    setUser({ name: "Maya Chen", email: "maya.chen@mit.edu", role: "participant" });
    nav({ to: "/onboarding" });
  };
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/70 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary">
              <Brain className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold">HackMind <span className="text-primary">AI</span></span>
          </Link>
          <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-3.5 w-3.5" /> Back
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-16">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-[11px] font-medium text-primary">
              <Sparkles className="h-3 w-3" /> Dell Innovate 2026 · Registration is open
            </div>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Join the hackathon.</h1>
            <p className="mt-3 max-w-lg text-muted-foreground">Tell us a bit about yourself and your idea. Our AI will analyze your profile in real time and help match you with the right team and domain.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" onClick={start} className="bg-primary text-primary-foreground hover:opacity-90">
                Start registration <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Link to="/login"><Button size="lg" variant="outline">I'm an admin</Button></Link>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { icon: Rocket, label: "3-step form", desc: "Takes ~4 minutes" },
                { icon: Users, label: "Smart teaming", desc: "AI suggests roles" },
                { icon: Trophy, label: "Real prizes", desc: "$25k pool" },
              ].map(i => (
                <div key={i.label} className="rounded-xl border border-border bg-card p-4">
                  <i.icon className="h-4 w-4 text-primary" />
                  <div className="mt-2 text-sm font-medium">{i.label}</div>
                  <div className="text-xs text-muted-foreground">{i.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">What you'll be asked</div>
            <ol className="mt-4 space-y-4">
              {[
                { n: "01", t: "Personal information", d: "Name, university, year of study, contact." },
                { n: "02", t: "Skills & experience", d: "Languages, frameworks, AI/ML, design." },
                { n: "03", t: "Hackathon details", d: "Team name, project idea, preferred domain." },
              ].map(s => (
                <li key={s.n} className="flex gap-4">
                  <span className="text-sm font-mono text-primary">{s.n}</span>
                  <div>
                    <div className="text-sm font-semibold">{s.t}</div>
                    <div className="text-xs text-muted-foreground">{s.d}</div>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-6 rounded-xl bg-secondary/30 p-4 text-xs text-secondary-foreground">
              <strong>Live AI panel</strong> updates as you type — you'll see detected skills, suggested team role, and a confidence score in real time.
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}