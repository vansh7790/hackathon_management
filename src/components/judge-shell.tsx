import { Link, Outlet, useRouterState, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard, FolderKanban, ClipboardCheck, Calendar, History, UserCircle2,
  Brain, LogOut, Menu, X, Bell, Clock,
} from "lucide-react";
import { useAuth, setUser } from "@/lib/auth-store";
import { Button } from "@/components/ui/button";

const items = [
  { to: "/judge", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/judge/projects", label: "Assigned Projects", icon: FolderKanban },
  { to: "/judge/evaluations", label: "Evaluations", icon: ClipboardCheck },
  { to: "/judge/schedule", label: "Schedule", icon: Calendar },
  { to: "/judge/feedback", label: "Feedback History", icon: History },
  { to: "/judge/profile", label: "Profile", icon: UserCircle2 },
];

export function JudgeShell() {
  const user = useAuth();
  const nav = useNavigate();
  const pathname = useRouterState({ select: s => s.location.pathname });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (user && user.role !== "judge") nav({ to: user.role === "participant" ? "/portal" : "/dashboard" });
  }, [user, nav]);

  const signOut = () => { setUser(null); nav({ to: "/login" }); };

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 transform border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-transform lg:static lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-5">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-primary to-accent">
              <Brain className="h-4 w-4 text-primary-foreground" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold text-sidebar-foreground">HackMind <span className="text-primary">Judge</span></div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Evaluator Console</div>
            </div>
          </Link>
          <button className="lg:hidden" onClick={() => setOpen(false)}><X className="h-5 w-5" /></button>
        </div>

        <div className="m-3 rounded-xl border border-sidebar-border bg-sidebar-accent/40 p-3">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-muted-foreground"><Clock className="h-3 w-3" /> Deadline</div>
          <div className="mt-1 text-sm font-semibold">2d 14h remaining</div>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-muted"><div className="h-full bg-accent" style={{ width: "62%" }} /></div>
        </div>

        <nav className="px-3 py-2">
          {items.map(it => {
            const active = it.exact ? pathname === it.to : pathname.startsWith(it.to);
            return (
              <Link key={it.to} to={it.to as string} onClick={() => setOpen(false)}
                className={`mb-1 flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${active ? "bg-primary/10 text-primary" : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"}`}>
                <it.icon className="h-4 w-4" />
                <span>{it.label}</span>
                {active && <motion.span layoutId="dot-judge" className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 border-t border-sidebar-border p-4">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-primary to-accent text-sm font-bold text-primary-foreground">
              {user?.name?.[0] ?? "J"}
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium">{user?.name ?? "Judge"}</div>
              <div className="truncate text-xs text-muted-foreground">Lead Evaluator</div>
            </div>
            <button onClick={signOut} className="rounded-md p-2 text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"><LogOut className="h-4 w-4" /></button>
          </div>
        </div>
      </aside>

      {open && <div onClick={() => setOpen(false)} className="fixed inset-0 z-30 bg-background/60 backdrop-blur-sm lg:hidden" />}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-card/80 backdrop-blur px-4 lg:px-8">
          <button className="lg:hidden" onClick={() => setOpen(true)}><Menu className="h-5 w-5" /></button>
          <div className="flex items-center gap-2 text-xs">
            <span className="rounded-full bg-accent/10 px-2.5 py-0.5 font-medium text-accent">Judging Round 2</span>
            <span className="text-muted-foreground">·</span>
            <span className="text-muted-foreground">12 of 15 projects assigned</span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="ghost" size="icon"><Bell className="h-4 w-4" /></Button>
          </div>
        </header>
        <main className="min-w-0 flex-1 p-4 lg:p-8"><Outlet /></main>
      </div>
    </div>
  );
}

export function JudgePageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
      <div className="min-w-0">
        <h1 className="truncate text-2xl font-bold tracking-tight lg:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {actions && <div className="shrink-0 flex items-center gap-2">{actions}</div>}
    </div>
  );
}