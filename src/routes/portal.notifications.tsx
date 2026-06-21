import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Bell, Users, Trophy, MessageSquare, AlertTriangle, Calendar, CheckCircle2 } from "lucide-react";
import { PortalHero } from "@/components/portal-shell";
import { useState } from "react";

export const Route = createFileRoute("/portal/notifications")({ component: Page });

type N = { id: number; icon: any; title: string; body: string; time: string; type: "info" | "success" | "warning" | "team"; unread: boolean };

const seed: N[] = [
  { id: 1, icon: Trophy, title: "You climbed to rank #3!", body: "Team Alpha overtook Team Sigma in the predicted leaderboard.", time: "12 min ago", type: "success", unread: true },
  { id: 2, icon: AlertTriangle, title: "Mid-build check-in due", body: "Submit your update by Friday EOD to stay eligible for the Innovation Award.", time: "1h ago", type: "warning", unread: true },
  { id: 3, icon: Users, title: "Sofia joined your team", body: "Sofia Kim accepted your invitation to Team Alpha.", time: "3h ago", type: "team", unread: true },
  { id: 4, icon: MessageSquare, title: "Mentor feedback received", body: "Dr. Patel left 3 comments on your pitch deck draft.", time: "Yesterday", type: "info", unread: false },
  { id: 5, icon: Calendar, title: "Workshop reminder", body: "GenAI on Edge — Auditorium B at 6pm tomorrow.", time: "Yesterday", type: "info", unread: false },
  { id: 6, icon: CheckCircle2, title: "Registration confirmed", body: "Welcome to Dell Innovate 2026! Check your email for the confirmation.", time: "3 days ago", type: "success", unread: false },
];

const tones: Record<N["type"], string> = {
  info: "text-primary bg-primary/10",
  success: "text-accent bg-accent/10",
  warning: "text-warning bg-warning/15",
  team: "text-secondary-foreground bg-secondary/40",
};

function Page() {
  const [items, setItems] = useState(seed);
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const visible = items.filter(i => filter === "all" || i.unread);
  const markAll = () => setItems(it => it.map(i => ({ ...i, unread: false })));

  return (
    <div>
      <PortalHero title="Notifications" subtitle="Stay on top of every update from your hackathon." />

      <div className="mb-4 flex items-center gap-2">
        {(["all","unread"] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium capitalize transition ${filter === f ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground border border-border hover:bg-muted"}`}>
            {f} {f === "unread" && `(${items.filter(i => i.unread).length})`}
          </button>
        ))}
        <button onClick={markAll} className="ml-auto text-xs text-primary hover:underline">Mark all as read</button>
      </div>

      <div className="space-y-2">
        {visible.map((n, i) => (
          <motion.div key={n.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
            className={`flex items-start gap-4 rounded-xl border bg-card p-4 shadow-sm ${n.unread ? "border-primary/30" : "border-border"}`}>
            <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${tones[n.type]}`}><n.icon className="h-5 w-5" /></div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <div className="text-sm font-semibold">{n.title}</div>
                {n.unread && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
              </div>
              <p className="mt-0.5 text-sm text-muted-foreground">{n.body}</p>
              <div className="mt-2 flex items-center gap-1.5 text-[11px] text-muted-foreground"><Bell className="h-3 w-3" /> {n.time}</div>
            </div>
          </motion.div>
        ))}
        {visible.length === 0 && <div className="rounded-xl border border-border bg-card p-12 text-center text-sm text-muted-foreground">All caught up 🎉</div>}
      </div>
    </div>
  );
}