import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [{ title: "Reset password — HackMind AI" }] }),
  component: Forgot,
});

function Forgot() {
  const [sent, setSent] = useState(false);
  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-12" style={{ background: "var(--gradient-hero)" }}>
      <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="w-full max-w-md glass-strong rounded-2xl p-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl" style={{ background: "var(--gradient-primary)" }}>
            <Brain className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-semibold">HackMind AI</span>
        </Link>
        <h1 className="mt-6 text-2xl font-bold">Reset your password</h1>
        <p className="mt-1 text-sm text-muted-foreground">We'll email you a secure reset link.</p>
        {sent ? (
          <div className="mt-6 rounded-lg border border-accent/40 bg-accent/10 p-4 text-sm text-accent">Reset link sent. Check your inbox.</div>
        ) : (
          <div className="mt-6 space-y-4">
            <div><Label>Email</Label><Input className="mt-2" type="email" placeholder="you@university.edu" required /></div>
            <Button type="submit" className="w-full bg-gradient-to-r from-primary to-secondary text-primary-foreground">Send reset link</Button>
          </div>
        )}
        <p className="mt-6 text-center text-xs text-muted-foreground">Remembered it? <Link to="/login" className="text-primary">Log in</Link></p>
      </form>
    </div>
  );
}