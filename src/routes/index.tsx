import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Brain, Shield, Users, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HackMind AI — The AI Co-Pilot for Hackathon Organizers" },
      { name: "description", content: "Run smarter hackathons. Admins manage. Participants build. AI helps both." },
      { property: "og:title", content: "HackMind AI" },
      { property: "og:description", content: "Choose how you want to enter — as an Admin or a Participant." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary">
              <Brain className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold tracking-tight">HackMind <span className="text-primary">AI</span></span>
          </Link>
          <span className="hidden text-xs text-muted-foreground sm:inline">The AI Co-Pilot for Hackathon Organizers</span>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 pt-16 pb-10 text-center">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-primary" /> Welcome to Dell Innovate 2026
        </motion.div>
        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">How would you like to enter?</h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
          Two journeys, one platform. Admins get a command center for the entire event. Participants get a beautiful place to register, team up, and ship.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-24 md:grid-cols-2">
        <RoleCard
          to="/login"
          eyebrow="For event teams"
          title="Login as Admin"
          tagline="Run the entire hackathon from one intelligent command center."
          bullets={[
            "Publish hackathons and manage registrations",
            "Detect fraud rings and duplicate applicants",
            "Auto-assign reviewers with AI explanations",
            "Monitor bias and fairness across evaluations",
          ]}
          cta="Sign in to dashboard"
          icon={<Shield className="h-7 w-7 text-primary-foreground" />}
          accent="primary"
        />
        <RoleCard
          to="/join"
          eyebrow="For students & hackers"
          title="Join as Participant"
          tagline="Register in minutes, get matched, and start building."
          bullets={[
            "Smart registration with live AI insights",
            "Skill extraction and team-role suggestions",
            "Track your project and team progress",
            "Stay on top of the hackathon timeline",
          ]}
          cta="Start registration"
          icon={<Users className="h-7 w-7 text-primary" />}
          accent="secondary"
        />
      </section>

      <footer className="border-t border-border bg-card/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-muted-foreground sm:flex-row">
          <span>HackMind AI · © 2026</span>
          <span>Built for organizers. Loved by hackers.</span>
        </div>
      </footer>
    </div>
  );
}

function RoleCard({ to, eyebrow, title, tagline, bullets, cta, icon, accent }: {
  to: string; eyebrow: string; title: string; tagline: string; bullets: string[]; cta: string; icon: React.ReactNode; accent: "primary" | "secondary";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-sm transition hover:shadow-xl"
    >
      <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full opacity-50 blur-2xl" style={{ background: accent === "primary" ? "var(--primary)" : "var(--secondary)" }} />
      <div className="relative">
        <div className={`grid h-14 w-14 place-items-center rounded-2xl ${accent === "primary" ? "bg-primary" : "bg-secondary"}`}>
          {icon}
        </div>
        <div className="mt-6 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">{eyebrow}</div>
        <h2 className="mt-2 text-3xl font-bold tracking-tight">{title}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{tagline}</p>
        <ul className="mt-6 space-y-2.5">
          {bullets.map(b => (
            <li key={b} className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
        <Link to={to} className="mt-8 inline-block">
          <Button size="lg" className={accent === "primary" ? "bg-primary text-primary-foreground hover:opacity-90" : "border border-primary/30 bg-card text-primary hover:bg-primary/5"}>
            {cta} <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}