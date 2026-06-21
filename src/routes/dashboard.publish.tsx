import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Rocket, Save, Eye, Image as ImageIcon, Calendar, Trophy, Scale, Users, FileText, Building2 } from "lucide-react";
import { PageHeader } from "@/components/dashboard-shell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/dashboard/publish")({ component: Page });

const criteria = [
  { key: "innovation", label: "Innovation", weight: 25 },
  { key: "technical", label: "Technical Quality", weight: 25 },
  { key: "feasibility", label: "Feasibility", weight: 15 },
  { key: "impact", label: "Impact", weight: 20 },
  { key: "presentation", label: "Presentation", weight: 15 },
];

function Page() {
  const [weights, setWeights] = useState(criteria.map(c => c.weight));
  const total = weights.reduce((a, b) => a + b, 0);

  return (
    <div>
      <PageHeader title="Publish Hackathon" subtitle="Configure your event and publish it to the world." actions={
        <div className="flex gap-2">
          <Button variant="outline"><Save className="mr-2 h-4 w-4" /> Save draft</Button>
          <Button variant="outline"><Eye className="mr-2 h-4 w-4" /> Preview</Button>
          <Button className="bg-primary text-primary-foreground"><Rocket className="mr-2 h-4 w-4" /> Publish hackathon</Button>
        </div>
      } />

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <Section icon={FileText} title="Basics" subtitle="What is this hackathon about?">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Hackathon name"><Input defaultValue="Dell Innovate 2026" /></Field>
              <Field label="Theme"><Input defaultValue="Build the Future with AI" /></Field>
              <Field label="Description" full>
                <Textarea defaultValue="A 48-hour global hackathon for builders working on AI, healthcare, and sustainability." className="min-h-24" />
              </Field>
            </div>
          </Section>

          <Section icon={Calendar} title="Schedule & capacity">
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Start date"><Input type="date" defaultValue="2026-03-15" /></Field>
              <Field label="End date"><Input type="date" defaultValue="2026-03-17" /></Field>
              <Field label="Registration deadline"><Input type="date" defaultValue="2026-03-10" /></Field>
              <Field label="Maximum participants"><Input type="number" defaultValue={1500} /></Field>
              <Field label="Maximum teams"><Input type="number" defaultValue={350} /></Field>
              <Field label="Team size"><Input defaultValue="2 – 4" /></Field>
            </div>
          </Section>

          <Section icon={Scale} title="Evaluation criteria & weightages" subtitle={`Weights total to ${total}% — keep at 100% for valid scoring.`}>
            <div className="space-y-4">
              {criteria.map((c, i) => (
                <div key={c.key} className="grid grid-cols-[1fr_220px_60px] items-center gap-4">
                  <Label className="text-sm">{c.label}</Label>
                  <input type="range" min={0} max={50} value={weights[i]}
                    onChange={e => setWeights(w => w.map((x, idx) => idx === i ? Number(e.target.value) : x))}
                    className="accent-primary" />
                  <div className={`text-right font-semibold ${total === 100 ? "text-primary" : "text-warning"}`}>{weights[i]}%</div>
                </div>
              ))}
            </div>
          </Section>

          <Section icon={Trophy} title="Prizes & rules">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Prize pool"><Input defaultValue="$25,000" /></Field>
              <Field label="Number of winners"><Input type="number" defaultValue={5} /></Field>
              <Field label="Rules & guidelines" full>
                <Textarea className="min-h-24" defaultValue="All code must be written during the event. Teams of 2-4. Original work only." />
              </Field>
            </div>
          </Section>

          <Section icon={Building2} title="Organizer information">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Organization"><Input defaultValue="Dell Technologies" /></Field>
              <Field label="Contact email"><Input defaultValue="hackathons@dell.com" /></Field>
              <Field label="Point of contact"><Input defaultValue="Alex Morgan" /></Field>
              <Field label="Phone"><Input defaultValue="+1 (512) 555-0100" /></Field>
            </div>
          </Section>
        </div>

        <aside className="space-y-6">
          <Section icon={ImageIcon} title="Branding">
            <Upload label="Hackathon logo" hint="Square PNG, transparent background" />
            <div className="mt-4" />
            <Upload label="Event banner" hint="1600×600 recommended" />
          </Section>

          <Section icon={Users} title="Visibility">
            <div className="space-y-3 text-sm">
              {["Public listing", "Allow waitlist", "Require admin approval", "Issue digital certificates"].map(o => (
                <label key={o} className="flex items-center justify-between">
                  <span>{o}</span>
                  <input type="checkbox" defaultChecked={o !== "Require admin approval"} className="h-4 w-4 accent-primary" />
                </label>
              ))}
            </div>
          </Section>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl border border-primary/30 bg-primary/5 p-5 text-sm">
            <div className="font-semibold text-primary">Ready to publish?</div>
            <p className="mt-1 text-xs text-muted-foreground">Once published, your hackathon will appear on the public registration page and emails will go out to your subscriber list.</p>
            <Button className="mt-4 w-full bg-primary text-primary-foreground"><Rocket className="mr-2 h-4 w-4" /> Publish now</Button>
          </motion.div>
        </aside>
      </div>
    </div>
  );
}

function Section({ icon: Icon, title, subtitle, children }: any) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-5 flex items-start gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary"><Icon className="h-4 w-4" /></div>
        <div>
          <h3 className="font-semibold">{title}</h3>
          {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
        </div>
      </div>
      {children}
    </div>
  );
}
function Field({ label, children, full }: any) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <Label className="mb-2 block text-xs text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}
function Upload({ label, hint }: { label: string; hint: string }) {
  return (
    <div>
      <Label className="mb-2 block text-xs text-muted-foreground">{label}</Label>
      <div className="flex flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-border bg-background p-6 text-center text-xs text-muted-foreground">
        <ImageIcon className="h-5 w-5 text-primary" />
        <div className="mt-1">Drag & drop or <span className="font-medium text-primary">browse</span></div>
        <div className="text-[10px]">{hint}</div>
      </div>
    </div>
  );
}