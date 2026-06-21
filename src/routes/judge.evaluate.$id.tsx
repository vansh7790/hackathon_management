import { createFileRoute, Link, useParams, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Save, Send, Lightbulb, Sparkles, ThumbsUp, AlertTriangle, MessageSquare } from "lucide-react";
import { JudgePageHeader } from "@/components/judge-shell";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { projects } from "@/lib/mock-data";

export const Route = createFileRoute("/judge/evaluate/$id")({ component: Page });

const criteria = [
  { key: "innovation", label: "Innovation", desc: "Originality and creativity of the solution" },
  { key: "technical", label: "Technical Complexity", desc: "Engineering depth and execution quality" },
  { key: "feasibility", label: "Feasibility", desc: "Practicality of real-world deployment" },
  { key: "impact", label: "User Impact", desc: "Magnitude of value delivered to users" },
  { key: "presentation", label: "Presentation Quality", desc: "Clarity and polish of the demo" },
] as const;

function Page() {
  const { id } = useParams({ from: "/judge/evaluate/$id" });
  const nav = useNavigate();
  const project = projects.find(p => p.id === id) ?? projects[0];

  const [scores, setScores] = useState<Record<string, number>>(
    Object.fromEntries(criteria.map(c => [c.key, 7]))
  );
  const [comments, setComments] = useState("");
  const [suggestions, setSuggestions] = useState("");
  const [strengths, setStrengths] = useState("");
  const [improvements, setImprovements] = useState("");

  const total = useMemo(() => Object.values(scores).reduce((a, b) => a + b, 0), [scores]);
  const avg = (total / criteria.length).toFixed(1);
  const percent = Math.round((total / (criteria.length * 10)) * 100);

  return (
    <div>
      <Link to="/judge/projects" className="mb-3 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to assigned projects
      </Link>
      <JudgePageHeader title={`Evaluate · ${project.name}`} subtitle={`${project.domain} · ${project.technologies.slice(0,4).join(" · ")}`} />
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <h3 className="text-sm font-semibold">Project Brief</h3>
            <p className="mt-2 text-sm text-muted-foreground">{project.problem}</p>
            <p className="mt-2 text-sm text-muted-foreground">{project.description}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.technologies.map(t => (
                <span key={t} className="rounded-md bg-secondary/40 px-2 py-0.5 text-[10px] font-medium text-secondary-foreground">{t}</span>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <h3 className="text-sm font-semibold">Scoring Criteria</h3>
            <p className="mt-1 text-xs text-muted-foreground">Rate each criterion from 1 (poor) to 10 (exceptional).</p>
            <div className="mt-5 space-y-5">
              {criteria.map(c => (
                <div key={c.key}>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium">{c.label}</div>
                      <div className="text-[11px] text-muted-foreground">{c.desc}</div>
                    </div>
                    <div className="rounded-md bg-primary/10 px-2.5 py-1 text-sm font-semibold text-primary tabular-nums">{scores[c.key]}/10</div>
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <input type="range" min={1} max={10} step={1} value={scores[c.key]}
                      onChange={e => setScores(s => ({ ...s, [c.key]: Number(e.target.value) }))}
                      className="h-2 flex-1 cursor-pointer accent-[var(--color-primary)]" />
                    <div className="flex gap-0.5">
                      {Array.from({ length: 10 }).map((_, i) => (
                        <button key={i} onClick={() => setScores(s => ({ ...s, [c.key]: i + 1 }))}
                          className={`h-5 w-2 rounded-sm transition ${i < scores[c.key] ? "bg-primary" : "bg-muted"}`} />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <Block icon={ThumbsUp} title="Strengths" tint="text-accent" value={strengths} onChange={setStrengths} placeholder="What does this project do exceptionally well?" />
            <Block icon={AlertTriangle} title="Improvement Areas" tint="text-orange-500" value={improvements} onChange={setImprovements} placeholder="Where would you focus to make this stronger?" />
            <Block icon={MessageSquare} title="Comments" tint="text-primary" value={comments} onChange={setComments} placeholder="General comments for the team and the organisers." />
            <Block icon={Lightbulb} title="Suggestions" tint="text-primary" value={suggestions} onChange={setSuggestions} placeholder="Concrete next steps or pivots you'd recommend." />
          </div>
        </div>
        <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
          <motion.div className="rounded-2xl border border-primary/30 bg-card p-6 shadow-sm" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-2 text-xs font-medium text-primary"><Sparkles className="h-4 w-4" /> Total Score</div>
            <div className="mt-3 flex items-baseline gap-2">
              <div className="text-5xl font-bold tabular-nums">{total}</div>
              <div className="text-sm text-muted-foreground">/ {criteria.length * 10}</div>
            </div>
            <div className="mt-1 text-sm text-muted-foreground">Average <span className="font-semibold text-foreground">{avg}/10</span> · <span className="font-semibold text-foreground">{percent}%</span></div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
              <motion.div className="h-full bg-gradient-to-r from-primary to-accent" animate={{ width: `${percent}%` }} />
            </div>
            <div className="mt-5 space-y-1.5">
              {criteria.map(c => (
                <div key={c.key} className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">{c.label}</span>
                  <span className="font-semibold tabular-nums">{scores[c.key]}</span>
                </div>
              ))}
            </div>
          </motion.div>
          <div className="space-y-2">
            <Button onClick={() => nav({ to: "/judge/feedback" })} className="w-full">
              <Send className="mr-2 h-4 w-4" /> Submit Evaluation
            </Button>
            <Button variant="outline" className="w-full"><Save className="mr-2 h-4 w-4" /> Save Draft</Button>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Block({ icon: Icon, title, tint, value, onChange, placeholder }: any) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <div className={`flex items-center gap-2 text-sm font-semibold ${tint}`}><Icon className="h-4 w-4" /> {title}</div>
      <Textarea className="mt-3" rows={5} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} />
    </div>
  );
}