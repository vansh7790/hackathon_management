import { useEffect, useState } from "react";
import type { Role } from "./mock-data";

const KEY = "hackmind_user";
const PROFILE_KEY = "hackmind_participant_profile";
export interface AuthUser { name: string; email: string; role: Role }

export function getUser(): AuthUser | null {
  if (typeof window === "undefined") return null;
  try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch { return null; }
}
export function setUser(u: AuthUser | null) {
  if (typeof window === "undefined") return;
  if (u) localStorage.setItem(KEY, JSON.stringify(u));
  else localStorage.removeItem(KEY);
  window.dispatchEvent(new Event("hackmind-auth"));
}
export function useAuth() {
  const [user, set] = useState<AuthUser | null>(null);
  useEffect(() => {
    set(getUser());
    const h = () => set(getUser());
    window.addEventListener("hackmind-auth", h);
    window.addEventListener("storage", h);
    return () => { window.removeEventListener("hackmind-auth", h); window.removeEventListener("storage", h); };
  }, []);
  return user;
}

export interface ParticipantProfile {
  fullName: string; studentId: string; email: string; phone: string;
  college: string; degree: string; year: string;
  languages: string[]; frameworks: string[]; databases: string[]; ai: string[]; design: string[]; experience: string;
  idea: string; problem: string; preferredDomain: string; techStack: string[]; teamPreference: string;
  createdAt: string;
}
export function getProfile(): ParticipantProfile | null {
  if (typeof window === "undefined") return null;
  try { return JSON.parse(localStorage.getItem(PROFILE_KEY) || "null"); } catch { return null; }
}
export function setProfile(p: ParticipantProfile | null) {
  if (typeof window === "undefined") return;
  if (p) localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
  else localStorage.removeItem(PROFILE_KEY);
  window.dispatchEvent(new Event("hackmind-auth"));
}