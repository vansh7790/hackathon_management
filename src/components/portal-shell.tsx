import { Link, Outlet, useRouterState, useNavigate } from "@tanstack/react-router";
import { useState, useEffect, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Home, Users, Rocket, Bell, ClipboardCheck, Brain, LogOut, Menu, X,
} from "lucide-react";
import { useAuth, setUser, getProfile } from "@/lib/auth-store";
import { Button } from "@/components/ui/button";

const items = [
  { to: "/portal", label: "Dashboard", icon: Home, exact: true },
  { to: "/portal/registration", label: "My Registration", icon: ClipboardCheck },
  { to: "/portal/project", label: "My Project", icon: Rocket },
  { to: "/portal/team", label: "Team Status", icon: Users },
  { to: "/portal/notifications", label: "Notifications", icon: Bell },
];

export function PortalShell() {
  const user = useAuth();
  const nav = useNavigate();
  const pathname = useRouterState({ select: s => s.location.pathname });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (user && user.role !== "participant") {
      nav({ to: user.role === "judge" ? "/judge" : "/dashboard" });
      return;
    }
    if (user?.role === "participant" && !getProfile()) {
      nav({ to: "/onboarding" });
    }
  }, [user, nav]);

  const signOut = () => { setUser(null); nav({ to: "/login" }); };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-border bg-card/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 lg:px-8">
          <div className="flex items-center gap-6">
            <Link to="/portal" className="flex items-center gap-2">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary">
                <Brain className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="leading-tight">
                <div className="text-sm font-semibold">HackMind <span className="text-primary">Portal</span></div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Participant</div>
              </div>
            </Link>
            <nav className="hidden items-center gap-1 lg:flex">
              {items.map(it => {
                const active = it.exact ? pathname === it.to : pathname.startsWith(it.to);
                return (
                  <Link key={it.to} to={it.to as string}
                    className={`relative rounded-lg px-3 py-2 text-sm font-medium transition ${active ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}>
                    {it.label}
                    {active && <motion.span layoutId="portal-active" className="absolute inset-x-2 -bottom-[17px] h-0.5 rounded-full bg-primary" />}
                  </Link>
                );
              })}
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-3 rounded-full border border-border bg-secondary/40 px-3 py-1.5 md:flex">
              <div className="grid h-7 w-7 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{user?.name?.[0] ?? "P"}</div>
              <div className="leading-tight">
                <div className="text-xs font-medium">{user?.name ?? "Participant"}</div>
                <div className="text-[10px] text-muted-foreground">Team Alpha · MIT</div>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={signOut} title="Sign out"><LogOut className="h-4 w-4" /></Button>
            <button className="lg:hidden" onClick={() => setOpen(true)}><Menu className="h-5 w-5" /></button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-0 z-40 bg-foreground/40 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)}>
          <div className="absolute inset-y-0 right-0 w-72 bg-card p-4" onClick={e => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-semibold">Menu</span>
              <button onClick={() => setOpen(false)}><X className="h-5 w-5" /></button>
            </div>
            {items.map(it => (
              <Link key={it.to} to={it.to as string} onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-muted">
                <it.icon className="h-4 w-4 text-primary" /> {it.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 py-6 lg:px-8 lg:py-10">
        <Outlet />
      </main>
    </div>
  );
}

export function PortalHero({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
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