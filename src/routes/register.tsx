import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { setUser } from "@/lib/auth-store";
import type { Role } from "@/lib/mock-data";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Sign up — HackMind AI" }] }),
  component: Register,
});

function Register() {
  const nav = useNavigate();
  const [role, setRole] = useState<Role>("organizer");
  const [name, setName] = useState("Alex Morgan");
  const [email, setEmail] = useState("alex@hackmind.ai");
  const submit = (e: React.FormEvent) => { e.preventDefault(); setUser({ name, email, role }); nav({ to: "/dashboard" }); };
  return (
    <div className="relative flex min-h-screen items-center justify-center px-6 py-12" style={{ background: "var(--gradient-hero)" }}>
      <div className="absolute inset-0 grid-bg opacity-20" />
      <form onSubmit={submit} className="relative w-full max-w-md glass-strong rounded-2xl p-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl" style={{ background: "var(--gradient-primary)" }}>
            <Brain className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-semibold">HackMind AI</span>
        </Link>
        <h1 className="mt-6 text-2xl font-bold">Create your account</h1>
        <p className="mt-1 text-sm text-muted-foreground">Start running smarter hackathons in minutes.</p>
        <div className="mt-6 space-y-4">
          <div>
            <Label>I am a</Label>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {(["organizer","judge","participant"] as Role[]).map(r => (
                <button key={r} type="button" onClick={() => setRole(r)}
                  className={`rounded-lg border px-3 py-2 text-xs capitalize transition ${role===r?"border-primary bg-primary/10 text-primary":"border-border text-muted-foreground hover:bg-muted/40"}`}>
                  {r}
                </button>
              ))}
            </div>
          </div>
          <div><Label>Name</Label><Input className="mt-2" value={name} onChange={e => setName(e.target.value)} /></div>
          <div><Label>Email</Label><Input className="mt-2" type="email" value={email} onChange={e => setEmail(e.target.value)} /></div>
          <div><Label>Password</Label><Input className="mt-2" type="password" defaultValue="••••••••" /></div>
          <Button type="submit" className="w-full bg-gradient-to-r from-primary to-secondary text-primary-foreground">Create account</Button>
          <p className="text-center text-xs text-muted-foreground">Already have an account? <Link to="/login" className="text-primary">Log in</Link></p>
        </div>
      </form>
    </div>
  );
}