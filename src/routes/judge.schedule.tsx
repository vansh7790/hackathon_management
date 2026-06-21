import { createFileRoute } from "@tanstack/react-router";
import { JudgePageHeader } from "@/components/judge-shell";
import { Calendar, Clock, MapPin, Video } from "lucide-react";

export const Route = createFileRoute("/judge/schedule")({ component: Page });

const events = [
  { day: "Mon · Oct 13", time: "09:00 – 10:30", title: "Judging Round 2 Kickoff", mode: "Video", color: "text-primary" },
  { day: "Mon · Oct 13", time: "14:00 – 17:00", title: "Project Demos · Healthcare Track", mode: "Hall B", color: "text-accent" },
  { day: "Tue · Oct 14", time: "10:00 – 12:00", title: "Live Pitch Sessions · AI & Fintech", mode: "Video", color: "text-primary" },
  { day: "Tue · Oct 14", time: "15:00 – 16:00", title: "Calibration Session with Panel", mode: "Video", color: "text-orange-500" },
  { day: "Wed · Oct 15", time: "11:00 – 13:00", title: "Final Deliberation & Winner Selection", mode: "Hall A", color: "text-accent" },
];

function Page() {
  return (
    <div>
      <JudgePageHeader title="Schedule" subtitle="Your judging calendar for this hackathon." />
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h3 className="flex items-center gap-2 text-sm font-semibold"><Calendar className="h-4 w-4 text-primary" /> Upcoming Sessions</h3>
          <div className="mt-4 space-y-3">
            {events.map((e, i) => (
              <div key={i} className="flex items-start gap-4 rounded-xl border border-border bg-background p-4">
                <div className="grid h-14 w-14 place-items-center rounded-lg bg-primary/10 text-center text-[10px] font-semibold leading-tight text-primary">
                  {e.day.split(" · ")[1]}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold">{e.title}</div>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {e.time}</span>
                    <span className={`flex items-center gap-1 ${e.color}`}>
                      {e.mode === "Video" ? <Video className="h-3 w-3" /> : <MapPin className="h-3 w-3" />} {e.mode}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <h3 className="text-sm font-semibold">This Week</h3>
            <div className="mt-4 grid grid-cols-7 gap-2 text-center text-xs">
              {["M","T","W","T","F","S","S"].map((d, i) => (
                <div key={i} className={`rounded-lg border p-3 ${i < 3 ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground"}`}>
                  <div>{d}</div>
                  <div className="mt-1 text-sm font-bold">{13 + i}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <h3 className="text-sm font-semibold">Deadline Tracker</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="flex items-center justify-between"><span>Round 2 evaluations</span><span className="text-orange-500">2d 14h</span></li>
              <li className="flex items-center justify-between"><span>Final scoring lock</span><span className="text-muted-foreground">4d 02h</span></li>
              <li className="flex items-center justify-between"><span>Winner announcement</span><span className="text-muted-foreground">5d 10h</span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}