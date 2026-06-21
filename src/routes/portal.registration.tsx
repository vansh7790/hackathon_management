import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Sparkles, CheckCircle2, User, Code2, Rocket, ChevronRight, ChevronLeft, Award, Zap } from "lucide-react";
import { PortalHero } from "@/components/portal-shell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { aiSkillExtract, domains } from "@/lib/mock-data";

export const Route = createFileRoute("/portal/registration")({ component: Page });

type Form = {
  fullName: string; studentId: string; email: string; phone: string;
  college: string; degree: string; year: string;
  languages: string; frameworks: string; databases: string; ai: string; design: string; experience: string;
  idea: string; problem: string; preferredDomain: string; techStack: string; teamPreference: string;
};

const initial: Form = {
  fullName: "Maya Chen", studentId: "MIT-2026-0184", email: "maya.chen@mit.edu", phone: "+1 (617) 555-0142",
  college: "MIT", degree: "B.S. Computer Science", year: "3rd Year",
  languages: "TypeScript, Python, Go", frameworks: "React, Next.js, FastAPI", databases: "PostgreSQL, MongoDB",
  ai: "TensorFlow, PyTorch, LangChain", design: "Figma, Tailwind", experience: "Intermediate",
  idea: "MindBloom — an AI mental-health co-pilot for students",
  problem: "Students lack confidential, 24/7 mental health support. MindBloom uses GenAI to provide guided journaling, mood tracking, and crisis triage.",
  preferredDomain: "Healthcare", techStack: "React, FastAPI, PyTorch, PostgreSQL",
  teamPreference: "Join existing team",
};

const steps = [
  { id: 0, label: "Personal", icon: User },
  { id: 1, label: "Skills", icon: Code2 },
  { id: 2, label: "Project", icon: Rocket },
];

function Page() {
  const [form, setForm] = useState<Form>(initial);
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const combinedSkills = `${form.languages} ${form.frameworks} ${form.databases} ${form.ai}`;
  const analysis = useMemo(() => aiSkillExtract(combinedSkills), [combinedSkills]);

  return (
    <div>
      <PortalHero title="Registration" subtitle="Tell us about you — our AI co-pilot will tailor your hackathon experience in real time." />

      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        {/* Form */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          {/* Stepper */}
          <div className="mb-6 flex items-center gap-2">
            {steps.map((s, i) => (
              <div key={s.id} className="flex items-center gap-2">
                <button onClick={() => setStep(i)} className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition ${i === step ? "bg-primary text-primary-foreground" : i < step ? "bg-accent/15 text-accent" : "bg-muted text-muted-foreground"}`}>
                  <s.icon className="h-3.5 w-3.5" /> {s.label}
                </button>
                {i < steps.length - 1 && <ChevronRight className="h-3 w-3 text-muted-foreground" />}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }}>
              {step === 0 && (
                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="Full Name" v={form.fullName} on={set("fullName")} />
                  <Field label="Student ID" v={form.studentId} on={set("studentId")} />
                  <Field label="Email" v={form.email} on={set("email")} />
                  <Field label="Phone Number" v={form.phone} on={set("phone")} />
                  <Field label="College / University" v={form.college} on={set("college")} />
                  <Field label="Degree" v={form.degree} on={set("degree")} />
                  <Field label="Year of Study" v={form.year} on={set("year")} />
                </div>
              )}
              {step === 1 && (
                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="Programming Languages" v={form.languages} on={set("languages")} />
                  <Field label="Frameworks" v={form.frameworks} on={set("frameworks")} />
                  <Field label="Databases" v={form.databases} on={set("databases")} />
                  <Field label="AI / ML Skills" v={form.ai} on={set("ai")} />
                  <Field label="Design Skills" v={form.design} on={set("design")} />
                  <div>
                    <Label className="text-xs">Experience Level</Label>
                    <div className="mt-2 grid grid-cols-4 gap-1.5">
                      {["Beginner","Intermediate","Advanced","Expert"].map(e => (
                        <button key={e} type="button" onClick={() => setForm(f => ({ ...f, experience: e }))}
                          className={`rounded-md border px-2 py-1.5 text-[11px] transition ${form.experience === e ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted"}`}>
                          {e}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              {step === 2 && (
                <div className="grid gap-4">
                  <Field label="Project Idea" v={form.idea} on={set("idea")} />
                  <div>
                    <Label className="text-xs">Problem Statement</Label>
                    <Textarea className="mt-1.5" rows={4} value={form.problem} onChange={set("problem")} />
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <Label className="text-xs">Preferred Domain</Label>
                      <select value={form.preferredDomain} onChange={e => setForm(f => ({ ...f, preferredDomain: e.target.value }))}
                        className="mt-1.5 h-9 w-full rounded-md border border-input bg-background px-3 text-sm">
                        {domains.map(d => <option key={d}>{d}</option>)}
                      </select>
                    </div>
                    <Field label="Tech Stack" v={form.techStack} on={set("techStack")} />
                  </div>
                  <div>
                    <Label className="text-xs">Team Preference</Label>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {["Solo","Join existing team","Form new team"].map(t => (
                        <button key={t} type="button" onClick={() => setForm(f => ({ ...f, teamPreference: t }))}
                          className={`rounded-lg border px-3 py-2 text-xs transition ${form.teamPreference === t ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted"}`}>
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
            <Button variant="outline" disabled={step === 0} onClick={() => setStep(s => Math.max(0, s - 1))}>
              <ChevronLeft className="mr-2 h-4 w-4" /> Back
            </Button>
            {step < 2 ? (
              <Button onClick={() => setStep(s => Math.min(2, s + 1))} className="bg-primary text-primary-foreground">
                Continue <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button onClick={() => setSubmitted(true)} className="bg-accent text-accent-foreground">
                <CheckCircle2 className="mr-2 h-4 w-4" /> Submit Registration
              </Button>
            )}
          </div>
          {submitted && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              className="mt-4 rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm text-accent">
              <CheckCircle2 className="mr-2 inline h-4 w-4" /> Registration submitted — we'll match you with a team within 24 hours.
            </motion.div>
          )}
        </div>

        {/* AI Analysis */}
        <aside className="space-y-4">
          <div className="sticky top-20 space-y-4">
            <div className="rounded-2xl border border-primary/30 bg-card p-5 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-medium text-primary">
                <Brain className="h-4 w-4" /> AI Analysis · live
                <span className="ml-auto flex h-2 w-2 items-center"><span className="h-2 w-2 animate-ping rounded-full bg-accent" /></span>
              </div>
              <div className="mt-4">
                <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Confidence Score</div>
                <div className="mt-1 flex items-baseline gap-2">
                  <div className="text-3xl font-bold text-primary">{analysis.confidence}%</div>
                  <div className="text-xs text-accent">High</div>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                  <motion.div className="h-full bg-primary" initial={{ width: 0 }} animate={{ width: `${analysis.confidence}%` }} transition={{ duration: 0.6 }} />
                </div>
              </div>

              <div className="mt-5">
                <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Skills Detected ({analysis.extracted.length})</div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {analysis.extracted.slice(0, 8).map((s, i) => (
                    <motion.span key={i} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.04 }}
                      className="rounded-md bg-secondary/40 px-2 py-0.5 text-[11px] font-medium text-secondary-foreground">
                      {s.tech}
                    </motion.span>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Skill Categories</div>
                <div className="mt-2 space-y-1.5">
                  {Array.from(new Set(analysis.extracted.map(s => s.category))).map(cat => (
                    <div key={cat} className="flex items-center justify-between rounded-md bg-muted/60 px-2.5 py-1.5 text-xs">
                      <span>{cat}</span>
                      <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2">
                <Mini icon={Award} label="Suggested Role" value="Full-Stack AI" />
                <Mini icon={Zap} label="Classification" value={analysis.level} />
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-medium">
                <Sparkles className="h-4 w-4 text-accent" /> Team Compatibility
              </div>
              <p className="mt-2 text-xs text-muted-foreground">Based on your profile, you'd thrive on a team needing strong AI + frontend coverage.</p>
              <div className="mt-3 space-y-2">
                {[
                  { name: "Team Nova", match: 92, gap: "Needs AI Engineer" },
                  { name: "Team Orbit", match: 84, gap: "Needs Frontend" },
                  { name: "Team Quantum", match: 71, gap: "Needs Backend" },
                ].map(t => (
                  <div key={t.name} className="rounded-lg border border-border bg-background p-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium">{t.name}</span>
                      <span className="text-accent">{t.match}%</span>
                    </div>
                    <div className="mt-1 text-[10px] text-muted-foreground">{t.gap}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({ label, v, on }: { label: string; v: string; on: (e: any) => void }) {
  return (
    <div>
      <Label className="text-xs">{label}</Label>
      <Input className="mt-1.5" value={v} onChange={on} />
    </div>
  );
}
function Mini({ icon: Icon, label, value }: any) {
  return (
    <div className="rounded-lg border border-border bg-background p-2.5">
      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-muted-foreground"><Icon className="h-3 w-3" /> {label}</div>
      <div className="mt-1 text-sm font-semibold">{value}</div>
    </div>
  );
}