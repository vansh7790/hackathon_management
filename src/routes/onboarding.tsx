import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain, Sparkles, CheckCircle2, User, Code2, Rocket, ChevronRight, ChevronLeft,
  Award, Zap, Plus, X, Loader2, Target, Users2,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { aiSkillExtract, domains } from "@/lib/mock-data";
import { useAuth, setUser, setProfile, type ParticipantProfile } from "@/lib/auth-store";

export const Route = createFileRoute("/onboarding")({
  head: () => ({ meta: [{ title: "Onboarding — HackMind AI" }] }),
  component: Onboarding,
});

const steps = [
  { id: 0, label: "Personal Details", icon: User, desc: "Who you are" },
  { id: 1, label: "Skills & Experience", icon: Code2, desc: "What you build with" },
  { id: 2, label: "Project Details", icon: Rocket, desc: "Your hackathon idea" },
];

type Form = {
  fullName: string; studentId: string; email: string; phone: string;
  college: string; degree: string; year: string;
  languages: string[]; frameworks: string[]; databases: string[]; ai: string[]; design: string[]; experience: string;
  idea: string; problem: string; preferredDomain: string; techStack: string[]; teamPreference: string;
};

const empty: Form = {
  fullName: "", studentId: "", email: "", phone: "",
  college: "", degree: "", year: "3rd Year",
  languages: [], frameworks: [], databases: [], ai: [], design: [], experience: "Intermediate",
  idea: "", problem: "", preferredDomain: "AI", techStack: [], teamPreference: "Join existing team",
};

const suggest = {
  languages: ["TypeScript", "Python", "Go", "Rust", "Java", "C++", "Swift", "Kotlin"],
  frameworks: ["React", "Next.js", "Vue", "FastAPI", "Django", "Express", "Spring", "Flutter"],
  databases: ["PostgreSQL", "MongoDB", "Redis", "MySQL", "Supabase", "Firebase"],
  ai: ["TensorFlow", "PyTorch", "LangChain", "OpenAI", "HuggingFace", "Scikit-learn"],
  design: ["Figma", "Tailwind", "Framer Motion", "Adobe XD"],
  techStack: ["React", "FastAPI", "PostgreSQL", "PyTorch", "Tailwind", "Next.js"],
};

function Onboarding() {
  const nav = useNavigate();
  const user = useAuth();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Form>(empty);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  // Auto-claim a participant identity if user visits directly
  useEffect(() => {
    if (!user) setUser({ name: "New Participant", email: "you@hackmind.ai", role: "participant" });
    else if (user.role !== "participant") nav({ to: user.role === "judge" ? "/judge" : "/dashboard" });
  }, [user, nav]);

  useEffect(() => {
    if (user?.name && !form.fullName) setForm(f => ({ ...f, fullName: user.name, email: user.email }));
  }, [user]); // eslint-disable-line

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const combined = [...form.languages, ...form.frameworks, ...form.databases, ...form.ai].join(" ");
  const analysis = useMemo(() => aiSkillExtract(combined), [combined]);

  const allSkills = [...form.languages, ...form.frameworks, ...form.databases, ...form.ai, ...form.design];
  const completion = Math.min(
    100,
    Math.round(
      ((form.fullName ? 12 : 0) + (form.email ? 8 : 0) + (form.college ? 10 : 0) +
       (form.studentId ? 5 : 0) + (form.phone ? 5 : 0) +
       Math.min(25, allSkills.length * 3) +
       (form.idea ? 12 : 0) + (form.problem ? 15 : 0) + (form.techStack.length ? 8 : 0))
    )
  );

  const stepValid = step === 0
    ? !!(form.fullName && form.email && form.college)
    : step === 1
      ? allSkills.length >= 2
      : !!(form.idea && form.problem);

  const submit = async () => {
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1400));
    const profile: ParticipantProfile = { ...form, createdAt: new Date().toISOString() };
    setProfile(profile);
    setUser({ name: form.fullName, email: form.email, role: "participant" });
    setSubmitting(false);
    setDone(true);
    setTimeout(() => nav({ to: "/portal" }), 1800);
  };

  if (done) return <SuccessScreen name={form.fullName} confidence={analysis.confidence} level={analysis.level} />;

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="border-b border-border bg-card/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 lg:px-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary">
              <Brain className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold">HackMind <span className="text-primary">Onboarding</span></div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Participant Registration</div>
            </div>
          </Link>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span>Profile completion</span>
            <div className="h-1.5 w-32 overflow-hidden rounded-full bg-muted">
              <motion.div className="h-full bg-primary" animate={{ width: `${completion}%` }} />
            </div>
            <span className="w-8 text-right font-medium text-foreground">{completion}%</span>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-[1fr_360px] lg:px-8 lg:py-10">
        {/* Form column */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Create your hackathon profile</h1>
            <p className="mt-1 text-sm text-muted-foreground">Our AI co-pilot analyses your inputs in real time to match you with the perfect team and challenge.</p>
          </div>

          {/* Stepper */}
          <div className="grid grid-cols-3 gap-2">
            {steps.map((s, i) => (
              <button key={s.id} onClick={() => setStep(i)}
                className={`rounded-xl border p-3 text-left transition ${i === step ? "border-primary bg-primary/10" : i < step ? "border-accent/40 bg-accent/5" : "border-border bg-card"}`}>
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-muted-foreground">
                  <s.icon className={`h-3.5 w-3.5 ${i <= step ? "text-primary" : ""}`} />
                  Step {i + 1}
                </div>
                <div className="mt-1 text-sm font-semibold">{s.label}</div>
                <div className="text-[11px] text-muted-foreground">{s.desc}</div>
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
                {step === 0 && (
                  <div className="grid gap-4 md:grid-cols-2">
                    <Field label="Full Name" v={form.fullName} on={set("fullName")} placeholder="Maya Chen" />
                    <Field label="Student ID" v={form.studentId} on={set("studentId")} placeholder="MIT-2026-0184" />
                    <Field label="Email" v={form.email} on={set("email")} placeholder="you@university.edu" />
                    <Field label="Phone Number" v={form.phone} on={set("phone")} placeholder="+1 (555) 555-0000" />
                    <Field label="College / University" v={form.college} on={set("college")} placeholder="MIT" />
                    <Field label="Degree Program" v={form.degree} on={set("degree")} placeholder="B.S. Computer Science" />
                    <div className="md:col-span-2">
                      <Label className="text-xs">Year of Study</Label>
                      <div className="mt-2 grid grid-cols-5 gap-1.5">
                        {["1st Year","2nd Year","3rd Year","4th Year","Postgrad"].map(y => (
                          <button key={y} type="button" onClick={() => setForm(f => ({ ...f, year: y }))}
                            className={`rounded-md border px-2 py-2 text-xs transition ${form.year === y ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted"}`}>
                            {y}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                {step === 1 && (
                  <div className="space-y-5">
                    <TagInput label="Programming Languages" values={form.languages} suggest={suggest.languages} onChange={v => setForm(f => ({ ...f, languages: v }))} />
                    <TagInput label="Frameworks" values={form.frameworks} suggest={suggest.frameworks} onChange={v => setForm(f => ({ ...f, frameworks: v }))} />
                    <div className="grid gap-5 md:grid-cols-2">
                      <TagInput label="Databases" values={form.databases} suggest={suggest.databases} onChange={v => setForm(f => ({ ...f, databases: v }))} />
                      <TagInput label="AI / ML" values={form.ai} suggest={suggest.ai} onChange={v => setForm(f => ({ ...f, ai: v }))} />
                    </div>
                    <TagInput label="Design Skills" values={form.design} suggest={suggest.design} onChange={v => setForm(f => ({ ...f, design: v }))} />
                    <div>
                      <Label className="text-xs">Experience Level</Label>
                      <div className="mt-2 grid grid-cols-4 gap-2">
                        {["Beginner","Intermediate","Advanced","Expert"].map(e => (
                          <button key={e} type="button" onClick={() => setForm(f => ({ ...f, experience: e }))}
                            className={`rounded-lg border px-3 py-2.5 text-sm transition ${form.experience === e ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted"}`}>
                            {e}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                {step === 2 && (
                  <div className="space-y-5">
                    <Field label="Project Idea" v={form.idea} on={set("idea")} placeholder="MindBloom — an AI mental-health co-pilot for students" />
                    <div>
                      <Label className="text-xs">Problem Statement</Label>
                      <Textarea className="mt-1.5" rows={4} value={form.problem} onChange={set("problem")}
                        placeholder="Describe the problem you're solving, who it impacts, and why it matters." />
                    </div>
                    <div className="grid gap-5 md:grid-cols-2">
                      <div>
                        <Label className="text-xs">Preferred Domain</Label>
                        <select value={form.preferredDomain} onChange={e => setForm(f => ({ ...f, preferredDomain: e.target.value }))}
                          className="mt-1.5 h-10 w-full rounded-md border border-input bg-background px-3 text-sm">
                          {domains.map(d => <option key={d}>{d}</option>)}
                        </select>
                      </div>
                      <div>
                        <Label className="text-xs">Team Preference</Label>
                        <select value={form.teamPreference} onChange={e => setForm(f => ({ ...f, teamPreference: e.target.value }))}
                          className="mt-1.5 h-10 w-full rounded-md border border-input bg-background px-3 text-sm">
                          {["Solo","Join existing team","Form new team"].map(t => <option key={t}>{t}</option>)}
                        </select>
                      </div>
                    </div>
                    <TagInput label="Tech Stack" values={form.techStack} suggest={suggest.techStack} onChange={v => setForm(f => ({ ...f, techStack: v }))} />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
              <Button variant="outline" disabled={step === 0} onClick={() => setStep(s => Math.max(0, s - 1))}>
                <ChevronLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              {step < 2 ? (
                <Button disabled={!stepValid} onClick={() => setStep(s => Math.min(2, s + 1))}>
                  Continue <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button disabled={!stepValid || submitting} onClick={submit}>
                  {submitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Finalising profile…</> : <><CheckCircle2 className="mr-2 h-4 w-4" /> Submit Registration</>}
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
          <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-card p-5 shadow-sm">
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
            <div className="relative">
              <div className="flex items-center gap-2 text-xs font-medium text-primary">
                <Brain className="h-4 w-4" /> AI Insights · live
                <span className="ml-auto flex h-2 w-2"><span className="h-2 w-2 animate-ping rounded-full bg-accent" /></span>
              </div>
              <div className="mt-4">
                <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Confidence Score</div>
                <div className="mt-1 flex items-baseline gap-2">
                  <div className="text-4xl font-bold text-primary tabular-nums">{analysis.confidence}%</div>
                  <div className="text-xs text-accent">{analysis.confidence > 85 ? "High" : "Building"}</div>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                  <motion.div className="h-full bg-gradient-to-r from-primary to-accent" animate={{ width: `${analysis.confidence}%` }} />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2">
                <Mini icon={Zap} label="Experience" value={analysis.level} />
                <Mini icon={Award} label="Suggested Role" value={analysis.extracted.some(s => s.category === "AI/ML") ? "AI Engineer" : analysis.extracted.some(s => s.category === "Frontend") ? "Full-Stack" : "Generalist"} />
                <Mini icon={Target} label="Recommended Domain" value={form.preferredDomain} />
                <Mini icon={Users2} label="Team Fit" value={`${Math.min(98, 70 + analysis.extracted.length * 3)}%`} />
              </div>

              <div className="mt-5">
                <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Skills Detected ({analysis.extracted.length})</div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {analysis.extracted.length === 0 && <span className="text-xs text-muted-foreground">Add skills to see live analysis…</span>}
                  {analysis.extracted.slice(0, 12).map((s, i) => (
                    <motion.span key={i} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.03 }}
                      className="rounded-md bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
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
                      <span>{cat}</span><CheckCircle2 className="h-3.5 w-3.5 text-accent" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-medium"><Sparkles className="h-4 w-4 text-accent" /> Predicted Team Matches</div>
            <div className="mt-3 space-y-2">
              {[
                { name: "Team Nova", match: Math.min(98, 70 + analysis.extracted.length * 4), gap: "Needs AI Engineer" },
                { name: "Team Orbit", match: Math.min(96, 64 + analysis.extracted.length * 3), gap: "Needs Frontend" },
                { name: "Team Quantum", match: Math.min(94, 60 + analysis.extracted.length * 2), gap: "Needs Backend" },
              ].map(t => (
                <div key={t.name} className="rounded-lg border border-border bg-background p-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium">{t.name}</span><span className="text-accent">{t.match}%</span>
                  </div>
                  <div className="mt-1 h-1 overflow-hidden rounded-full bg-muted"><div className="h-full bg-accent" style={{ width: `${t.match}%` }} /></div>
                  <div className="mt-1 text-[10px] text-muted-foreground">{t.gap}</div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({ label, v, on, placeholder }: { label: string; v: string; on: (e: any) => void; placeholder?: string }) {
  return (
    <div>
      <Label className="text-xs">{label}</Label>
      <Input className="mt-1.5" value={v} onChange={on} placeholder={placeholder} />
    </div>
  );
}

function TagInput({ label, values, suggest, onChange }: { label: string; values: string[]; suggest: string[]; onChange: (v: string[]) => void }) {
  const [draft, setDraft] = useState("");
  const add = (v: string) => {
    const t = v.trim();
    if (t && !values.includes(t)) onChange([...values, t]);
    setDraft("");
  };
  const remove = (v: string) => onChange(values.filter(x => x !== v));
  return (
    <div>
      <div className="flex items-center justify-between">
        <Label className="text-xs">{label}</Label>
        <span className="text-[10px] text-muted-foreground">{values.length} selected</span>
      </div>
      <div className="mt-1.5 flex flex-wrap items-center gap-1.5 rounded-md border border-input bg-background p-2">
        {values.map(v => (
          <span key={v} className="inline-flex items-center gap-1 rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
            {v} <button type="button" onClick={() => remove(v)}><X className="h-3 w-3" /></button>
          </span>
        ))}
        <input value={draft} onChange={e => setDraft(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); add(draft); } }}
          placeholder={values.length === 0 ? "Type or pick below…" : ""}
          className="min-w-[120px] flex-1 bg-transparent px-1 py-0.5 text-sm outline-none" />
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {suggest.filter(s => !values.includes(s)).slice(0, 8).map(s => (
          <button type="button" key={s} onClick={() => add(s)}
            className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/40 px-2.5 py-0.5 text-[11px] text-muted-foreground hover:border-primary hover:text-primary">
            <Plus className="h-3 w-3" /> {s}
          </button>
        ))}
      </div>
    </div>
  );
}

function Mini({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-background p-2.5">
      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-muted-foreground"><Icon className="h-3 w-3" /> {label}</div>
      <div className="mt-1 truncate text-sm font-semibold">{value}</div>
    </div>
  );
}

function SuccessScreen({ name, confidence, level }: { name: string; confidence: number; level: string }) {
  return (
    <div className="grid min-h-screen place-items-center bg-background p-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
        <div className="bg-gradient-to-br from-primary to-accent p-8 text-primary-foreground">
          <CheckCircle2 className="h-10 w-10" />
          <h2 className="mt-4 text-2xl font-bold">Registration Successful</h2>
          <p className="mt-1 text-sm opacity-90">Welcome to HackMind, {name.split(" ")[0]}. Your profile is live.</p>
        </div>
        <div className="space-y-3 p-6">
          {[
            { ok: true, label: "Profile Created", detail: "Personal & academic details saved" },
            { ok: true, label: "AI Analysis Completed", detail: `Confidence ${confidence}% · ${level} classification` },
            { ok: true, label: "Team Matching Started", detail: "Predicted matches ready in your dashboard" },
          ].map(s => (
            <div key={s.label} className="flex items-start gap-3 rounded-lg border border-border bg-background p-3">
              <CheckCircle2 className="mt-0.5 h-4 w-4 text-accent" />
              <div>
                <div className="text-sm font-medium">{s.label}</div>
                <div className="text-xs text-muted-foreground">{s.detail}</div>
              </div>
            </div>
          ))}
          <div className="flex items-center justify-center gap-2 pt-2 text-xs text-muted-foreground">
            <Loader2 className="h-3 w-3 animate-spin" /> Redirecting to your dashboard…
          </div>
        </div>
      </motion.div>
    </div>
  );
}