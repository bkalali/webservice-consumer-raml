"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [dragging, setDragging] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("video/")) return;
    const url = URL.createObjectURL(file);
    setVideoUrl(url);
    setFileName(file.name);
  }, []);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(true);
  };

  const onDragLeave = () => setDragging(false);

  const handleAnalyze = () => {
    setAnalyzing(true);
    setTimeout(() => {
      router.push("/analysis");
    }, 2200);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-[#1a2540] bg-[#060b15]/90 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-green-500 flex items-center justify-center">
              <TennisBallIcon />
            </div>
            <span className="font-bold text-white tracking-tight text-lg">
              SERVE<span className="text-green-400">RECOVERY</span>
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 font-mono bg-[#0d1526] border border-[#1a2540] rounded-full px-3 py-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            AI ENGINE READY
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-12 text-center">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-green-400 bg-green-400/10 border border-green-400/20 rounded-full px-4 py-1.5 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
          COMPUTER VISION · BIOMECHANICS · RECOVERY ANALYTICS
        </div>
        <h1 className="text-5xl md:text-6xl font-black text-white leading-tight mb-4 tracking-tight">
          Why Are You Late
          <br />
          <span className="text-green-400">After Your Serve?</span>
        </h1>
        <p className="text-slate-400 text-lg max-w-xl mx-auto leading-relaxed">
          Upload your serve video. Our AI analyzes your landing mechanics,
          recovery posture, and movement chain to tell you exactly where
          you&apos;re losing time.
        </p>

        {/* Stats row */}
        <div className="flex items-center justify-center gap-8 mt-10 mb-14">
          {[
            { value: "0.3s", label: "Avg time lost" },
            { value: "94%", label: "Detection accuracy" },
            { value: "6", label: "Biomechanical markers" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-2xl font-black text-white">{s.value}</div>
              <div className="text-xs text-slate-500 mt-0.5 font-medium uppercase tracking-wider">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Upload Section */}
      <section className="max-w-3xl mx-auto px-6 w-full pb-20 flex-1">
        {!videoUrl ? (
          <div
            onDrop={onDrop}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onClick={() => fileInputRef.current?.click()}
            className={`
              relative cursor-pointer rounded-2xl border-2 border-dashed p-16
              flex flex-col items-center justify-center gap-5
              transition-all duration-200
              ${dragging
                ? "border-green-400 bg-green-400/8"
                : "border-[#1a2540] bg-[#0d1526] hover:border-green-400/40 hover:bg-[#0d1526]/80"
              }
            `}
          >
            <div className={`
              w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-200
              ${dragging ? "bg-green-400/20" : "bg-[#1a2540]"}
            `}>
              <UploadIcon active={dragging} />
            </div>

            <div className="text-center">
              <p className="text-white font-semibold text-xl mb-2">
                {dragging ? "Drop your video" : "Upload Serve Video"}
              </p>
              <p className="text-slate-500 text-sm">
                Drag & drop or click to browse &mdash; MP4, MOV, AVI up to 500MB
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
                className="px-6 py-2.5 bg-green-500 hover:bg-green-400 text-black font-bold text-sm rounded-lg transition-colors duration-150 glow-pulse"
              >
                Choose File
              </button>
            </div>

            <p className="text-xs text-slate-600 font-mono">
              Best results: sideview or 45° angle · 720p or above
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept="video/*"
              className="hidden"
              onChange={onFileChange}
            />

            {/* Corner accents */}
            <span className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-green-400/30 rounded-tl" />
            <span className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-green-400/30 rounded-tr" />
            <span className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-green-400/30 rounded-bl" />
            <span className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-green-400/30 rounded-br" />
          </div>
        ) : (
          <div className="space-y-6">
            {/* Video Preview */}
            <div className="rounded-2xl overflow-hidden border border-[#1a2540] bg-black relative">
              <div className="absolute top-3 left-3 z-10 flex items-center gap-2 bg-black/70 backdrop-blur-sm rounded-lg px-3 py-1.5">
                <span className="w-2 h-2 rounded-full bg-green-400" />
                <span className="text-xs font-mono text-slate-300">PREVIEW</span>
              </div>
              <video
                src={videoUrl}
                controls
                className="w-full max-h-[420px] object-contain bg-black"
              />
            </div>

            {/* File info */}
            <div className="flex items-center gap-3 p-4 rounded-xl border border-[#1a2540] bg-[#0d1526]">
              <div className="w-10 h-10 rounded-lg bg-green-400/10 flex items-center justify-center flex-shrink-0">
                <VideoIcon />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{fileName}</p>
                <p className="text-xs text-slate-500 font-mono mt-0.5">Ready for analysis</p>
              </div>
              <button
                onClick={() => { setVideoUrl(null); setFileName(""); }}
                className="text-slate-500 hover:text-slate-300 transition-colors p-1 rounded"
              >
                <XIcon />
              </button>
            </div>

            {/* Analyze Button */}
            {!analyzing ? (
              <button
                onClick={handleAnalyze}
                className="w-full py-4 bg-green-500 hover:bg-green-400 active:bg-green-600 text-black font-black text-lg rounded-xl transition-all duration-150 tracking-tight glow-pulse flex items-center justify-center gap-3"
              >
                <BrainIcon />
                Analyze Serve Recovery
              </button>
            ) : (
              <AnalyzingState />
            )}

            <p className="text-center text-xs text-slate-600 font-mono">
              Video processed locally &mdash; never uploaded to external servers
            </p>
          </div>
        )}

        {/* Feature hints */}
        {!videoUrl && (
          <div className="grid grid-cols-3 gap-4 mt-8">
            {[
              { icon: <LandingIcon />, title: "Landing Analysis", desc: "Foot plant width, knee angle, center of mass" },
              { icon: <RecoveryIcon />, title: "Recovery Timing", desc: "Frames from landing to first explosive step" },
              { icon: <SplitIcon />, title: "Split Step", desc: "Pre-contact split step detection and timing" },
            ].map((f) => (
              <div
                key={f.title}
                className="p-4 rounded-xl border border-[#1a2540] bg-[#0d1526] card-hover"
              >
                <div className="mb-3 text-green-400">{f.icon}</div>
                <h3 className="text-sm font-semibold text-white mb-1">{f.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

/* ── Analyzing State ───────────────────────────── */
function AnalyzingState() {
  const steps = [
    "Detecting serve biomechanics...",
    "Mapping recovery trajectory...",
    "Scoring movement chain...",
    "Generating recommendations...",
  ];

  return (
    <div className="rounded-2xl border border-[#1a2540] bg-[#0d1526] p-8 space-y-5">
      <div className="flex items-center gap-3">
        <div className="relative w-8 h-8">
          <div className="absolute inset-0 rounded-full border-2 border-green-400/20" />
          <div className="absolute inset-0 rounded-full border-2 border-t-green-400 animate-spin" />
        </div>
        <span className="text-white font-semibold">AI Analysis Running</span>
      </div>
      <div className="space-y-3">
        {steps.map((step, i) => (
          <div key={step} className="flex items-center gap-3">
            <CheckAnimated delay={i * 500} />
            <span className="text-sm text-slate-400 font-mono">{step}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CheckAnimated({ delay }: { delay: number }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <span
      className={`w-4 h-4 rounded-full flex-shrink-0 transition-all duration-300 ${
        done ? "bg-green-500" : "bg-[#1a2540]"
      }`}
    />
  );
}

/* ── Icons ─────────────────────────────────────── */
function TennisBallIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-black">
      <circle cx="12" cy="12" r="10" />
      <path d="M6 12c0-3.3 2.7-6 6-6" />
      <path d="M18 12c0 3.3-2.7 6-6 6" />
    </svg>
  );
}

function UploadIcon({ active }: { active: boolean }) {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
      className={active ? "text-green-400" : "text-slate-500"}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  );
}

function VideoIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <polygon points="10,8 16,12 10,16" fill="#22c55e" stroke="none" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function BrainIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-1.04-4.79 3 3 0 0 1 .3-5.2 2.5 2.5 0 0 1 1.2-4.8z" />
      <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 1.04-4.79 3 3 0 0 0-.3-5.2A2.5 2.5 0 0 0 16.5 4.2z" />
    </svg>
  );
}

function LandingIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 2L8 8h8L12 2z" />
      <line x1="12" y1="8" x2="12" y2="16" />
      <path d="M7 16c0 2.8 2.2 5 5 5s5-2.2 5-5" />
      <line x1="4" y1="22" x2="20" y2="22" />
    </svg>
  );
}

function RecoveryIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
      <path d="M12 7v5l4 2" />
    </svg>
  );
}

function SplitIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="5" r="2" />
      <path d="M12 7v5" />
      <path d="M9 14l-4 6" />
      <path d="M15 14l4 6" />
      <path d="M9 14h6" />
    </svg>
  );
}
