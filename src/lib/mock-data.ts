export type Role = "organizer" | "judge" | "participant";

export const domains = ["AI", "Healthcare", "Education", "Blockchain", "Fintech", "Sustainability"] as const;

const universities = ["MIT", "Stanford", "Berkeley", "IIT Bombay", "ETH Zurich", "CMU", "Oxford", "NUS", "TU Munich", "Tsinghua"];
const firstNames = ["Aarav", "Maya", "Liam", "Sofia", "Ethan", "Zara", "Noah", "Aisha", "Lucas", "Priya", "Mia", "Kai", "Jin", "Leo", "Aria", "Omar", "Nina", "Theo", "Ivy", "Ravi", "Sara", "Eli", "Yuki", "Anya", "Ben"];
const lastNames = ["Patel", "Chen", "Garcia", "Kim", "Singh", "Müller", "Silva", "Johnson", "Wang", "Khan", "Brown", "Nguyen", "Tanaka", "Ali", "Lopez"];
const skillsPool = ["React", "TypeScript", "Node.js", "Python", "TensorFlow", "PyTorch", "Solidity", "Rust", "Go", "Figma", "PostgreSQL", "MongoDB", "Next.js", "Swift", "Kotlin", "Docker", "Kubernetes", "GraphQL", "Tailwind", "Three.js"];
const interestsPool = ["Generative AI", "Climate Tech", "Web3", "EdTech", "HealthTech", "DevTools", "Robotics", "AR/VR", "Open Source", "Fintech"];

function rand<T>(arr: readonly T[], i: number): T { return arr[i % arr.length]; }
function seeded(seed: number) { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }

export interface Participant {
  id: string; name: string; email: string; university: string;
  skills: string[]; interests: string[];
  experience: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  domain: typeof domains[number]; rawBio: string;
  aiConfidence: number; status: "verified" | "pending" | "duplicate";
  registeredAt: string;
  risk: "low" | "medium" | "high";
  riskExplanation: string;
  riskReasons: string[];
  projectIdea: string;
}

export const participants: Participant[] = Array.from({ length: 50 }, (_, i) => {
  const r = seeded(i + 1);
  const fn = rand(firstNames, i);
  const ln = rand(lastNames, Math.floor(r() * lastNames.length));
  const skills = Array.from({ length: 3 + Math.floor(r() * 3) }, (_, k) => rand(skillsPool, Math.floor(r() * 999) + k)).filter((v, idx, a) => a.indexOf(v) === idx);
  const interests = Array.from({ length: 2 + Math.floor(r() * 2) }, (_, k) => rand(interestsPool, Math.floor(r() * 999) + k)).filter((v, idx, a) => a.indexOf(v) === idx);
  const expLevels = ["Beginner", "Intermediate", "Advanced", "Expert"] as const;
  const risk: "low" | "medium" | "high" = i % 11 === 0 ? "high" : i % 5 === 0 ? "medium" : "low";
  const reasonsPool = {
    high: [
      ["Duplicate email detected across 2 other registrations", "Phone number reused in registration cluster", "Project idea matches 4 other submissions almost verbatim"],
      ["Registered within 30 seconds of two near-identical applications", "Bio text overlaps 92% with another applicant", "University email pattern inconsistent with claimed institution"],
    ],
    medium: [
      ["Project idea overlaps with one other registration", "Registration submitted from a shared IP range"],
      ["Phone number formatting matches a flagged batch", "Skill list closely mirrors a teammate's submission"],
    ],
    low: [
      ["All identity fields are unique", "Bio reads as authentic and personal"],
      ["Email domain matches stated university", "No pattern overlap with other registrants"],
    ],
  };
  const reasons = (reasonsPool[risk][i % 2]);
  const explanation =
    risk === "high" ? "This registration shows strong signals of being part of a duplicate or coordinated submission cluster. We recommend manual review before approving."
    : risk === "medium" ? "A few details overlap with other registrations. The applicant is likely legitimate, but worth a quick sanity check."
    : "Everything on this application looks consistent and authentic. Safe to approve.";
  const ideas = ["AI Mental Health Co-pilot","Carbon Credits on Chain","Adaptive Learning Tutor","Radiology Vision Assistant","Real-time Fraud Detection","Smart Energy Routing","Live Translation Earbuds","Crop Health Vision"];
  return {
    id: `p-${i + 1}`,
    name: `${fn} ${ln}`,
    email: `${fn.toLowerCase()}.${ln.toLowerCase()}@${rand(["mit.edu", "stanford.edu", "gmail.com", "iitb.ac.in"], i)}`,
    university: rand(universities, i),
    skills,
    interests,
    experience: expLevels[Math.min(3, Math.floor(r() * 4))],
    domain: rand(domains, i),
    rawBio: `I have worked with ${skills.join(", ")} and built projects in ${interests[0]}.`,
    aiConfidence: 78 + Math.floor(r() * 22),
    status: i % 17 === 0 ? "duplicate" : i % 9 === 0 ? "pending" : "verified",
    registeredAt: new Date(Date.now() - i * 86400000 * 0.3).toISOString(),
    risk,
    riskExplanation: explanation,
    riskReasons: reasons,
    projectIdea: rand(ideas, i),
  };
});

export interface Judge {
  id: string; name: string; expertise: string[]; domain: typeof domains[number];
  availability: "Full" | "Partial" | "Limited"; assigned: number; bias: number;
  avgScore: number;
}
export const judges: Judge[] = Array.from({ length: 10 }, (_, i) => {
  const r = seeded(i + 100);
  return {
    id: `j-${i + 1}`,
    name: `${rand(firstNames, i + 5)} ${rand(lastNames, i + 3)}`,
    expertise: Array.from({ length: 2 + Math.floor(r() * 2) }, (_, k) => rand(skillsPool, Math.floor(r() * 999) + k)).filter((v, idx, a) => a.indexOf(v) === idx),
    domain: rand(domains, i),
    availability: rand(["Full", "Partial", "Limited"] as const, i),
    assigned: Math.floor(r() * 8) + 1,
    bias: i === 2 ? 42 : Math.floor(r() * 15),
    avgScore: 65 + Math.floor(r() * 25),
  };
});

export interface Project {
  id: string; name: string; description: string; problem: string;
  technologies: string[]; domain: typeof domains[number];
  teamMembers: string[]; score: number; winProbability: number;
  submittedAt: string;
}
const projectNames = [
  "MindBloom — AI Mental Health Chatbot",
  "CarbonLedger — Blockchain Carbon Credits",
  "EduPath — Adaptive Learning Engine",
  "MediScan — Radiology Co-Pilot",
  "FinPulse — Realtime Fraud Detection",
  "GreenGrid — Smart Energy Routing",
  "LinguaLeap — Real-time Translator",
  "AgriSense — Crop Health Vision",
  "VoteGuard — ZK Voting Protocol",
  "CodeMentor — AI Pair Programmer",
  "ReliefMap — Disaster Coordination",
  "PocketDoc — Rural Telehealth",
  "DAOForge — No-code DAO Builder",
  "StudyMate — AI Tutor",
  "WasteWise — Circular Economy Tracker",
];
export const projects: Project[] = projectNames.map((n, i) => {
  const r = seeded(i + 500);
  return {
    id: `pr-${i + 1}`,
    name: n,
    description: `${n.split("—")[1]?.trim() ?? n} — solving real-world problems with cutting-edge tech.`,
    problem: `Addresses inefficiencies in ${rand(domains, i)} through automation and intelligent decisioning.`,
    technologies: Array.from({ length: 3 + Math.floor(r() * 2) }, (_, k) => rand(skillsPool, Math.floor(r() * 999) + k)).filter((v, idx, a) => a.indexOf(v) === idx),
    domain: rand(domains, i),
    teamMembers: participants.slice(i * 3, i * 3 + 4).map(p => p.name),
    score: 60 + Math.floor(r() * 35),
    winProbability: 40 + Math.floor(r() * 55),
    submittedAt: new Date(Date.now() - i * 86400000 * 0.5).toISOString(),
  };
}).sort((a, b) => b.winProbability - a.winProbability);

export interface Team {
  id: string; name: string; members: { name: string; role: string }[];
  compatibility: number; skillCoverage: number; innovation: number; domain: string;
}
export const teams: Team[] = [
  { id: "t1", name: "Team Alpha", domain: "AI", compatibility: 94, skillCoverage: 92, innovation: 88,
    members: [{name:"Aarav Patel",role:"Frontend"},{name:"Maya Chen",role:"Backend"},{name:"Liam Garcia",role:"AI Engineer"},{name:"Sofia Kim",role:"Designer"}] },
  { id: "t2", name: "Team Nova", domain: "Healthcare", compatibility: 89, skillCoverage: 95, innovation: 82,
    members: [{name:"Ethan Singh",role:"ML Lead"},{name:"Zara Müller",role:"Backend"},{name:"Noah Silva",role:"Product"},{name:"Aisha Johnson",role:"Frontend"}] },
  { id: "t3", name: "Team Orbit", domain: "Fintech", compatibility: 91, skillCoverage: 88, innovation: 90,
    members: [{name:"Lucas Wang",role:"Smart Contracts"},{name:"Priya Khan",role:"Backend"},{name:"Mia Brown",role:"Frontend"},{name:"Kai Nguyen",role:"Data"}] },
  { id: "t4", name: "Team Quantum", domain: "Sustainability", compatibility: 86, skillCoverage: 90, innovation: 94,
    members: [{name:"Jin Tanaka",role:"IoT"},{name:"Leo Ali",role:"Backend"},{name:"Aria Lopez",role:"Frontend"},{name:"Omar Patel",role:"Designer"}] },
];

export const evaluations = Array.from({ length: 100 }, (_, i) => {
  const r = seeded(i + 900);
  return {
    id: `e-${i+1}`,
    judgeId: judges[i % judges.length].id,
    projectId: projects[i % projects.length].id,
    innovation: 50 + Math.floor(r() * 50),
    technical: 50 + Math.floor(r() * 50),
    impact: 50 + Math.floor(r() * 50),
    presentation: 50 + Math.floor(r() * 50),
  };
});

export const biasAlerts = [
  { id: 1, level: "high" as const, judge: judges[2].name, message: "Scores 45% lower than panel average across 8 evaluations.", time: "2h ago" },
  { id: 2, level: "medium" as const, judge: judges[5].name, message: "Inconsistent scoring variance detected on similar projects.", time: "4h ago" },
  { id: 3, level: "low" as const, judge: judges[0].name, message: "Possible domain favoritism toward Blockchain projects.", time: "6h ago" },
];

export const stats = {
  totalParticipants: participants.length,
  projectsSubmitted: projects.length,
  activeJudges: judges.length,
  evaluationProgress: 72,
  biasAlerts: biasAlerts.length,
  completionRate: 84,
};

export const riskSummary = {
  total: participants.length,
  high: participants.filter(p => p.risk === "high").length,
  medium: participants.filter(p => p.risk === "medium").length,
  low: participants.filter(p => p.risk === "low").length,
  rings: 2,
};

export interface AuditEntry {
  id: string; reviewer: string; team: string; project: string;
  score: number; comment: string; timestamp: string;
}
export const auditLog: AuditEntry[] = Array.from({ length: 24 }, (_, i) => {
  const j = judges[i % judges.length];
  const p = projects[i % projects.length];
  const comments = [
    "Strong technical execution, well-defined problem statement.",
    "Innovative approach but feasibility needs more validation.",
    "Excellent presentation, demo flowed smoothly end to end.",
    "Impact story is compelling, scoring above panel median.",
    "Below-average score relative to panel — flagged for second review.",
    "Clear product thinking and a credible go-to-market plan.",
  ];
  return {
    id: `a-${i+1}`,
    reviewer: j.name,
    team: `Team ${["Alpha","Nova","Orbit","Quantum","Pulse","Vector","Echo","Forge"][i % 8]}`,
    project: p.name,
    score: 60 + ((i * 7) % 35),
    comment: comments[i % comments.length],
    timestamp: new Date(Date.now() - i * 1000 * 60 * 47).toISOString(),
  };
});

export function reviewerExplanation(judgeExpertise: string[], projectTech: string[], domainMatch: boolean) {
  const overlap = judgeExpertise.filter(e => projectTech.some(t => t.toLowerCase().includes(e.toLowerCase()) || e.toLowerCase().includes(t.toLowerCase())));
  if (overlap.length >= 2 && domainMatch) return `Strong match — this reviewer has deep expertise in ${overlap.slice(0,2).join(" and ")} and has previously judged in the same domain.`;
  if (overlap.length >= 1) return `Good match — the reviewer's experience with ${overlap[0]} aligns well with the project's technology stack.`;
  if (domainMatch) return `Reasonable match — the reviewer is active in this project's domain even without exact tech overlap.`;
  return `Backup match — assigned for balance; consider a stronger primary reviewer if available.`;
}

export const trendData = Array.from({ length: 14 }, (_, i) => ({
  day: `D${i + 1}`,
  registrations: Math.floor(8 + Math.sin(i / 2) * 6 + i * 2),
  submissions: Math.floor(2 + i * 0.9),
  evaluations: Math.floor(i * 1.6),
}));

export function aiSkillExtract(text: string) {
  const t = text.toLowerCase();
  const map: Record<string, string[]> = {
    Frontend: ["react", "vue", "angular", "next", "svelte", "tailwind"],
    Backend: ["node", "express", "django", "fastapi", "spring", "rails"],
    Database: ["mongo", "postgres", "mysql", "redis", "sqlite"],
    "AI/ML": ["tensorflow", "pytorch", "scikit", "llm", "openai", "python"],
    Blockchain: ["solidity", "ethereum", "rust", "web3"],
    Mobile: ["swift", "kotlin", "react native", "flutter"],
  };
  const out: { category: string; tech: string }[] = [];
  for (const [cat, kws] of Object.entries(map)) {
    for (const k of kws) if (t.includes(k)) out.push({ category: cat, tech: k });
  }
  const techCount = out.length;
  const level = techCount >= 5 ? "Expert" : techCount >= 3 ? "Intermediate" : techCount >= 1 ? "Beginner" : "Beginner";
  return { extracted: out, level, confidence: Math.min(98, 70 + techCount * 5) };
}