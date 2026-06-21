import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/dashboard-shell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/lib/auth-store";

export const Route = createFileRoute("/dashboard/settings")({ component: Page });

function Page() {
  const user = useAuth();
  return (
    <div>
      <PageHeader title="Settings" subtitle="Workspace preferences." />
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="glass rounded-2xl p-6">
          <h3 className="mb-4 font-semibold">Profile</h3>
          <div className="space-y-4">
            <div><Label>Name</Label><Input className="mt-2" defaultValue={user?.name ?? "Alex Morgan"} /></div>
            <div><Label>Email</Label><Input className="mt-2" defaultValue={user?.email ?? "alex@hackmind.ai"} /></div>
            <div><Label>Role</Label><Input className="mt-2 capitalize" defaultValue={user?.role ?? "organizer"} /></div>
            <Button className="bg-gradient-to-r from-primary to-secondary text-primary-foreground">Save changes</Button>
          </div>
        </div>
        <div className="glass rounded-2xl p-6">
          <h3 className="mb-4 font-semibold">AI features</h3>
          {[
            ["Skill extraction", true],
            ["Auto team formation", true],
            ["Judge auto-assignment", true],
            ["Bias detection alerts", true],
            ["Winner prediction", false],
          ].map(([l, on]) => (
            <div key={l as string} className="flex items-center justify-between border-t border-border py-3 first:border-t-0 first:pt-0">
              <span className="text-sm">{l}</span>
              <Switch defaultChecked={on as boolean} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}