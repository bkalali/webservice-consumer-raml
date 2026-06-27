"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const SCORE = 72;
const SCORE_MAX = 100;

const ANALYSIS = {
  primaryCause: "Landing Too Upright and Narrow",
  latencyMs: 310,
  whyLate:
    "Your serve landing position delays your ability to generate an explosive first step. By landing with a narrow base and insufficient knee bend, your center of mass stays too high — adding critical milliseconds before you can load and drive laterally toward the net or wide recovery positions.",
  evidenceItems: [
    { label: "Landing knee flexion", value: "12°", benchmark: "< 30° (suboptimal)", status: "warn" },
    { label: "Foot plant width", value: "0.6× shoulder", benchmark: "≥ 1.1× shoulder", status: "bad" },
    { label: "Recovery initiation lag", value: "+310 ms", benchmark: "< 180 ms", status: "bad" },
    { label: "Split step timing", value: "Absent", benchmark: "Pre-contact (300–400 ms)", status: "bad" },
    { label: "Torso angle post-serve", value: "78°", benchmark: "< 55° forward lean", status: "warn" },
    { label: "Arm follow-through recovery", value: "Moderate", benchmark: "Fast & loaded", status: "ok" },
  ],
  recommendations: [
    {
      number: 1,
      title: "Land Lower with a Wider Base",
      detail:
        "Train your serve finish to land with knee bend at 35–45° and foot width at least 1.1× shoulder width. This primes your hip and glute chain for explosive lateral movement.",
    },
    {
      number: 2,
      title: "Initiate Recovery Immediately on Landing",
      detail:
        "Recovery movement should begin within 150 ms of foot contact — not after the ball crosses the net. Condition this with shadow drills where you force the first step before the ball lands.",
    },
    {
      number: 3,
      title: "Execute a Split Step Before Opponent Contact",
      detail:
        "A well-timed split step (300–400 ms before contact) pre-loads your legs for directional change. Without it, you are always reacting from a static position — costing 0.2–0.4 s per rally.",
    },
  ],
  drills: [
    {
      number: 1,
      name: "Serve + Land Low + Hold",
      duration: "3 sets × 10 reps",
      cue: "After each serve, land and freeze in an athletic position for 2 full seconds. Focus on knee depth and foot width.",
      intensity: "Low",
    },
    {
      number: 2,
      name: "Serve + Split + First Step",
      duration: "3 sets × 8 reps",
      cue: "Serve, immediately split step as the coach or partner holds a ball, then explosive first step to a cone placed at net T-position.",
      intensity: "Medium",
    },
    {
      number: 3,
      name: "Serve + Wide Recovery Ball",
      duration: "4 sets × 6 reps",
      cue: "After each serve, a wide ball is fed to your weaker side. Score only when you reach it within 3 steps. Reinforces urgency and correct recovery mechanics under pressure.",
      intensity: "High",
    },
  ],
};

export default function AnalysisPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const circumference = 2 * Math.PI * 90;
  const offset = circumference - (SCORE / SCORE_MAX) * circumference;

  const scoreColor =
    SCORE >= 80 ? "#22c55e" : SCORE >= 60 ? "#f59e0b" : "#ef4444";

  return (
    <div className="min-h-screen bg-[#060b15]">
      {/* Header */}
      <header className="border-b border-[#1a2540] bg-[#060b15]/90 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors group"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
              className="group-hover:-translate-x-0.5 transition-transform">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            <span className="text-sm font-medium">New Analysis</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-green-500 flex items-center justify-center">
              <TennisBallIcon />
            </div>
            <span className="font-bold text-white tracking-tight">
              SERVE<span className="text-green-400">RECOVERY</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-slate-500 bg-[#0d1526] border border-[#1a2540] rounded-lg px-3 py-1.5">
              SESSION #4821
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12 space-y-8">
        {/* Top grid: Score + Primary Cause */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {/* Score Card */}
          <div className={`md:col-span-2 rounded-2xl border border-[#1a2540] bg-[#0d1526] p-8 flex flex-col items-center justify-center gap-4 ${mounted ? "animate-fade-in-up" : "opacity-0"}`}>
            <p className="text-xs font-mono text-slate-500 uppercase tracking-widest">
              Serve Recovery Score
            </p>
            <div className="relative w-52 h-52">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
                <circle cx="100" cy="100" r="90" fill="none" stroke="#1a2540" strokeWidth="12" />
                {mounted && (
                  <circle
                    cx="100"
                    cy="100"
                    r="90"
                    fill="none"
                    stroke={scoreColor}
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    style={{
                      transition: "stroke-dashoffset 1.4s cubic-bezier(0.4,0,0.2,1)",
                    }}
                  />
                )}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span
                  className="text-6xl font-black leading-none"
                  style={{ color: scoreColor }}
                >
                  {SCORE}
                </span>
                <span className="text-slate-500 text-sm font-mono mt-1">/ {SCORE_MAX}</span>
              </div>
            </div>
            <div className="text-center space-y-1">
              <ScoreLabel score={SCORE} />
              <p className="text-xs text-slate-600 font-mono">
                Top 28% of club players analyzed
              </p>
            </div>
            <div className="w-full grid grid-cols-3 gap-2 pt-2 border-t border-[#1a2540]">
              {[
                { label: "Mechanics", val: 68 },
                { label: "Timing", val: 74 },
                { label: "Recovery", val: 76 },
              ].map((m) => (
                <div key={m.label} className="text-center">
                  <div className="text-base font-bold text-white">{m.val}</div>
                  <div className="text-[10px] text-slate-600 font-mono">{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Primary Cause */}
          <div className={`md:col-span-3 space-y-5 ${mounted ? "animate-fade-in-up delay-100" : "opacity-0"}`}>
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-7">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <WarningIcon />
                </div>
                <div>
                  <p className="text-xs font-mono text-amber-400/80 uppercase tracking-widest mb-2">
                    Primary Cause of Lateness
                  </p>
                  <h2 className="text-2xl font-black text-white leading-tight mb-3">
                    {ANALYSIS.primaryCause}
                  </h2>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {ANALYSIS.whyLate}
                  </p>
                </div>
              </div>
            </div>

            {/* Latency callout */}
            <div className="rounded-xl border border-red-500/20 bg-red-500/5 px-6 py-4 flex items-center gap-5">
              <div className="text-center flex-shrink-0">
                <div className="text-4xl font-black text-red-400">+{ANALYSIS.latencyMs}</div>
                <div className="text-xs text-slate-500 font-mono">ms lost per rally</div>
              </div>
              <div className="flex-1 text-sm text-slate-400 leading-relaxed border-l border-[#1a2540] pl-5">
                At tour level, <span className="text-white font-semibold">150 ms</span> is the difference
                between reaching a wide ball and watching it pass. You&apos;re currently giving back
                more than double that on every serve.
              </div>
            </div>
          </div>
        </div>

        {/* Evidence Table */}
        <div className={`rounded-2xl border border-[#1a2540] bg-[#0d1526] overflow-hidden ${mounted ? "animate-fade-in-up delay-200" : "opacity-0"}`}>
          <div className="px-6 py-4 border-b border-[#1a2540] flex items-center gap-3">
            <ChartIcon />
            <h3 className="font-bold text-white">Biomechanical Evidence</h3>
            <span className="ml-auto text-xs font-mono text-slate-500">{ANALYSIS.evidenceItems.length} MARKERS TRACKED</span>
          </div>
          <div className="divide-y divide-[#1a2540]">
            {ANALYSIS.evidenceItems.map((ev) => (
              <div key={ev.label} className="px-6 py-4 flex items-center gap-4 hover:bg-white/[0.015] transition-colors">
                <StatusDot status={ev.status} />
                <span className="text-sm text-slate-300 flex-1 font-medium">{ev.label}</span>
                <span className="font-mono text-sm font-bold text-white w-32 text-right">{ev.value}</span>
                <span className="font-mono text-xs text-slate-500 w-44 text-right hidden md:block">{ev.benchmark}</span>
                <StatusBadge status={ev.status} />
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className={`${mounted ? "animate-fade-in-up delay-300" : "opacity-0"}`}>
          <SectionHeader icon={<TargetIcon />} label="Recommendations" count={3} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            {ANALYSIS.recommendations.map((rec) => (
              <div
                key={rec.number}
                className="rounded-xl border border-[#1a2540] bg-[#0d1526] p-6 card-hover"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-lg bg-green-500/15 border border-green-500/20 flex items-center justify-center text-green-400 font-black text-sm">
                    {rec.number}
                  </span>
                  <h4 className="font-bold text-white text-sm leading-tight">{rec.title}</h4>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">{rec.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Drills */}
        <div className={`${mounted ? "animate-fade-in-up delay-400" : "opacity-0"}`}>
          <SectionHeader icon={<DrillIcon />} label="Prescribed Drills" count={3} />
          <div className="space-y-4 mt-4">
            {ANALYSIS.drills.map((drill) => (
              <div
                key={drill.number}
                className="rounded-xl border border-[#1a2540] bg-[#0d1526] p-6 card-hover"
              >
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-xl border border-green-500/20 bg-green-500/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-green-400 font-black text-lg">{drill.number}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap mb-2">
                      <h4 className="font-bold text-white">{drill.name}</h4>
                      <span className="font-mono text-xs text-slate-400 bg-[#1a2540] rounded px-2 py-0.5">
                        {drill.duration}
                      </span>
                      <IntensityBadge level={drill.intensity} />
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed">{drill.cue}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer CTA */}
        <div className={`rounded-2xl border border-[#1a2540] bg-[#0d1526] p-8 text-center ${mounted ? "animate-fade-in-up delay-500" : "opacity-0"}`}>
          <p className="text-slate-400 text-sm mb-4">
            Ready to analyze another serve? Upload a new clip to track your improvement over time.
          </p>
          <button
            onClick={() => router.push("/")}
            className="px-8 py-3 bg-green-500 hover:bg-green-400 text-black font-bold rounded-xl transition-colors duration-150 text-sm"
          >
            Analyze Another Serve
          </button>
        </div>
      </main>
    </div>
  );
}

/* ── Sub-components ──────────────────────────── */

function ScoreLabel({ score }: { score: number }) {
  if (score >= 80)
    return <p className="text-sm font-semibold text-green-400">Strong Recovery</p>;
  if (score >= 60)
    return <p className="text-sm font-semibold text-amber-400">Needs Attention</p>;
  return <p className="text-sm font-semibold text-red-400">Critical Issues</p>;
}

function StatusDot({ status }: { status: string }) {
  const color = status === "ok" ? "bg-green-500" : status === "warn" ? "bg-amber-400" : "bg-red-500";
  return <span className={`w-2 h-2 rounded-full flex-shrink-0 ${color}`} />;
}

function StatusBadge({ status }: { status: string }) {
  if (status === "ok")
    return <span className="text-xs font-mono text-green-400 bg-green-500/10 rounded px-2 py-0.5 whitespace-nowrap">PASS</span>;
  if (status === "warn")
    return <span className="text-xs font-mono text-amber-400 bg-amber-500/10 rounded px-2 py-0.5 whitespace-nowrap">WARN</span>;
  return <span className="text-xs font-mono text-red-400 bg-red-500/10 rounded px-2 py-0.5 whitespace-nowrap">FAIL</span>;
}

function IntensityBadge({ level }: { level: string }) {
  const styles: Record<string, string> = {
    Low: "text-green-400 bg-green-500/10",
    Medium: "text-amber-400 bg-amber-500/10",
    High: "text-red-400 bg-red-500/10",
  };
  return (
    <span className={`text-xs font-mono rounded px-2 py-0.5 ${styles[level] ?? ""}`}>
      {level.toUpperCase()} INTENSITY
    </span>
  );
}

function SectionHeader({ icon, label, count }: { icon: React.ReactNode; label: string; count: number }) {
  return (
    <div className="flex items-center gap-3">
      <div className="text-green-400">{icon}</div>
      <h3 className="font-bold text-white text-lg">{label}</h3>
      <span className="text-xs font-mono text-slate-500 bg-[#1a2540] rounded px-2 py-0.5">{count}</span>
    </div>
  );
}

/* ── Icons ─────────────────────────────────── */
function TennisBallIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-black">
      <circle cx="12" cy="12" r="10" />
      <path d="M6 12c0-3.3 2.7-6 6-6" /><path d="M18 12c0 3.3-2.7 6-6 6" />
    </svg>
  );
}

function WarningIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2">
      <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" /><line x1="2" y1="20" x2="22" y2="20" />
    </svg>
  );
}

function TargetIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />
    </svg>
  );
}

function DrillIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polygon points="5 3 19 12 5 21 5 3" />
    </svg>
  );
}
