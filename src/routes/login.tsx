import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Brain, Shield, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { setUser } from "@/lib/auth-store";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Admin Login — HackMind AI" }] }),
  component: Login,
});

function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("alex@hackmind.ai");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setUser({ name: "Alex Morgan", email, role: "organizer" });
    nav({ to: "/dashboard" });
  };
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden lg:block bg-secondary/30">
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, var(--secondary) 0%, var(--background) 100%)", opacity: 0.6 }} />
        <div className="relative flex h-full flex-col justify-between p-12">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary">
              <Brain className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-semibold">HackMind AI</span>
          </Link>
          <div className="max-w-md">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground"><Shield className="h-6 w-6" /></div>
            <p className="mt-6 text-2xl font-semibold leading-snug">"HackMind cut our evaluation time by 80%. The bias detection alone is worth the price."</p>
            <p className="mt-3 text-sm text-muted-foreground">Anjali Rao · Lead Organizer, IIT Tech Fest</p>
          </div>
          <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to role selection
          </Link>
        </div>
      </div>
      <div className="flex items-center justify-center px-6 py-12">
        <motion.form initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} onSubmit={submit} className="w-full max-w-sm">
          <div className="mb-1 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-[11px] font-medium text-primary">
            <Shield className="h-3 w-3" /> Admin access
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight">Sign in to your workspace</h1>
          <p className="mt-2 text-sm text-muted-foreground">Manage hackathons, registrations, and reviewer fairness.</p>
          <div className="mt-8 space-y-4">
            <div>
              <Label htmlFor="email">Work email</Label>
              <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-2" />
            </div>
            <div>
              <Label htmlFor="pwd">Password</Label>
              <Input id="pwd" type="password" defaultValue="••••••••" className="mt-2" />
            </div>
            <div className="flex items-center justify-between text-xs">
              <label className="inline-flex items-center gap-2 text-muted-foreground">
                <input type="checkbox" defaultChecked className="h-3.5 w-3.5 rounded border-border" />
                Remember me
              </label>
              <Link to="/forgot-password" className="text-primary hover:underline">Forgot password?</Link>
            </div>
            <Button type="submit" className="w-full bg-primary text-primary-foreground hover:opacity-90">Sign in</Button>
            <div className="text-center text-xs text-muted-foreground">
              Not an admin? <Link to="/join" className="text-primary hover:underline">Join as participant</Link>
            </div>
          </div>
        </motion.form>
      </div>
    </div>
  );
}