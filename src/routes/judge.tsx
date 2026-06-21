import { createFileRoute } from "@tanstack/react-router";
import { JudgeShell } from "@/components/judge-shell";

export const Route = createFileRoute("/judge")({
  head: () => ({ meta: [{ title: "Judge Console — HackMind AI" }] }),
  component: JudgeShell,
});