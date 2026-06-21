import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, Award, Sparkles, Edit3 } from "lucide-react";
import { PortalHero } from "@/components/portal-shell";
import { useAuth } from "@/lib/auth-store";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/portal/profile")({ component: Page });

function Page() {
  const user = useAuth();
  const name = user?.name ?? "Maya Chen";
  return (
    <div>
      <PortalHero title="Profile" subtitle="Manage your participant identity and preferences." actions={
        <Button variant="outline"><Edit3 className="mr-2 h-4 w-4" /> Edit profile</Button>
      } />

      <div className="grid gap-6 lg:grid-cols-3">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-border bg-card p-6 text-center shadow-sm">
          <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">{name.split(" ").map(n => n[0]).join("")}</div>
          <h2 className="mt-4 text-lg font-bold">{name}</h2>
          <p className="text-xs text-muted-foreground">AI Engineer · Team Alpha</p>
          <div className="mt-4 flex justify-center gap-2">
            <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-[10px] font-medium text-accent">Verified</span>
            <span className="rounded-full bg-secondary/40 px-2.5 py-0.5 text-[10px] font-medium text-secondary-foreground">3 Hackathons</span>
          </div>
          <div className="mt-5 space-y-2 text-left text-sm">
            <Row icon={Mail} v={user?.email ?? "maya.chen@mit.edu"} />
            <Row icon={Phone} v="+1 (617) 555-0142" />
            <Row icon={MapPin} v="Cambridge, MA" />
            <Row icon={Github} v="github.com/mayachen" />
            <Row icon={Linkedin} v="linkedin.com/in/mayachen" />
          </div>
        </motion.div>

        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <h3 className="font-semibold">About</h3>
            <p className="mt-2 text-sm text-muted-foreground">3rd-year CS student at MIT focused on applied AI for healthcare. Built MindBloom, an open-source mental-health companion used by 1,200+ students.</p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <h3 className="font-semibold">Skills</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                { c: "Languages", v: ["TypeScript","Python","Go"] },
                { c: "Frameworks", v: ["React","Next.js","FastAPI"] },
                { c: "AI / ML", v: ["PyTorch","TensorFlow","LangChain"] },
                { c: "Cloud", v: ["AWS","Docker","Kubernetes"] },
              ].map(g => (
                <div key={g.c}>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{g.c}</div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {g.v.map(s => <span key={s} className="rounded-md border border-border bg-background px-2 py-0.5 text-[11px]">{s}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: "Hackathons", v: "3", icon: Award },
              { label: "Projects Shipped", v: "8", icon: Sparkles },
              { label: "Avg Team Score", v: "91", icon: Award },
            ].map(s => (
              <div key={s.label} className="rounded-2xl border border-border bg-card p-5 text-center shadow-sm">
                <s.icon className="mx-auto h-5 w-5 text-primary" />
                <div className="mt-2 text-2xl font-bold">{s.v}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ icon: Icon, v }: { icon: any; v: string }) {
  return <div className="flex items-center gap-2 text-xs text-muted-foreground"><Icon className="h-3.5 w-3.5 text-primary" /> <span className="truncate">{v}</span></div>;
}