import { Link, Outlet, useRouterState, useNavigate } from "@tanstack/react-router";
import { useState, useEffect, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Rocket, ShieldAlert, UsersRound, Target,
  Scale, ScrollText, BarChart3, Brain, Menu, X, LogOut, Bell, Search,
} from "lucide-react";
import { useAuth, setUser } from "@/lib/auth-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const items: { to: string; label: string; icon: typeof LayoutDashboard; exact?: boolean }[] = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard, exact: true },
  { to: "/dashboard/publish", label: "Publish Hackathon", icon: Rocket },
  { to: "/dashboard/registrations", label: "Registration Intelligence", icon: ShieldAlert },
  { to: "/dashboard/judges", label: "Reviewer Management", icon: UsersRound },
  { to: "/dashboard/assignments", label: "Reviewer Assignment", icon: Target },
  { to: "/dashboard/fairness", label: "Bias & Fairness", icon: Scale },
  { to: "/dashboard/audit", label: "Audit Logs", icon: ScrollText },
  { to: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
];

export function DashboardShell() {
  const user = useAuth();
  const nav = useNavigate();
  const pathname = useRouterState({ select: s => s.location.pathname });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (user?.role === "participant") nav({ to: "/portal" });
  }, [user, nav]);

  const signOut = () => { setUser(null); nav({ to: "/login" }); };

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 transform border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-transform lg:static lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-5">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-primary">
              <Brain className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-sm font-semibold text-sidebar-foreground">HackMind <span className="text-primary">AI</span></span>
          </Link>
          <button className="lg:hidden" onClick={() => setOpen(false)}><X className="h-5 w-5" /></button>
        </div>
        <nav className="px-3 py-4">
          {items.map(it => {
            const active = it.exact ? pathname === it.to : pathname.startsWith(it.to);
            return (
              <Link key={it.to} to={it.to as string}
                onClick={() => setOpen(false)}
                className={`mb-1 flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${active ? "bg-primary/10 text-primary" : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"}`}>
                <it.icon className="h-4 w-4" />
                <span>{it.label}</span>
                {active && <motion.span layoutId="dot-org" className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />}
              </Link>
            );
          })}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 border-t border-sidebar-border p-4">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
              {user?.name?.[0] ?? "A"}
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium">{user?.name ?? "Guest"}</div>
              <div className="truncate text-xs capitalize text-muted-foreground">{user?.role ?? "organizer"}</div>
            </div>
            <button onClick={signOut} className="rounded-md p-2 text-muted-foreground hover:bg-sidebar-accent hover:text-foreground">
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {open && <div onClick={() => setOpen(false)} className="fixed inset-0 z-30 bg-background/60 backdrop-blur-sm lg:hidden" />}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-card/80 backdrop-blur px-4 lg:px-8">
          <button className="lg:hidden" onClick={() => setOpen(true)}><Menu className="h-5 w-5" /></button>
          <div className="relative flex max-w-md flex-1 items-center">
            <Search className="absolute left-3 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search participants, projects, judges…" className="pl-9 bg-background" />
          </div>
          <Button variant="ghost" size="icon"><Bell className="h-4 w-4" /></Button>
        </header>
        <main className="min-w-0 flex-1 p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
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