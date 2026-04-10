"use client";

import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  Cpu,
  FileText,
  AlertTriangle,
  TrendingUp,
  Shield,
  Sparkles,
  Activity,
  CheckCircle2,
  Loader2,
  Zap,
  Brain,
  Download,
  Heart,
  ArrowRight,
  ShieldCheck,
  FileUp,
} from "lucide-react";

/* ── Agent Processing Steps ────────────────────── */
const processingSteps = [
  { label: "Document Authentication Agent", icon: Shield },
  { label: "Medical Diagnosis Agent", icon: Brain },
  { label: "Insurance Verification Agent", icon: ShieldCheck },
  { label: "Risk Assessment Agent", icon: AlertTriangle },
  { label: "Financial Planning Agent", icon: TrendingUp },
];

/* ── Agent Trail Data ──────────────────────────── */
const reportAgents = [
  { name: "Authenticator", status: "Document Verified", color: "bg-accent-green" },
  { name: "Diagnosis Agent", status: "Context Analyzed", color: "bg-accent-blue" },
  { name: "Insurance Agent", status: "Claim Drafted", color: "bg-accent-purple" },
  { name: "Risk Agent", status: "Risk Scored", color: "bg-accent-amber" },
  { name: "Financial Planner", status: "Plan Generated", color: "bg-accent-cyan" },
];

export default function DashboardPage() {
  const [step, setStep] = useState<"welcome" | "upload" | "processing" | "report">("welcome");
  const [currentAgent, setCurrentAgent] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [medicalFile, setMedicalFile] = useState<string | null>(null);
  const [insuranceFile, setInsuranceFile] = useState<string | null>(null);
  const medicalInputRef = useRef<HTMLInputElement>(null);
  const insuranceInputRef = useRef<HTMLInputElement>(null);

  const startProcessing = useCallback(() => {
    if (!medicalFile) return;
    setStep("processing");
    setCurrentAgent(0);

    const stepInterval = setInterval(() => {
      setCurrentAgent((prev) => {
        if (prev >= processingSteps.length - 1) {
          clearInterval(stepInterval);
          setTimeout(() => setStep("report"), 500);
          return prev;
        }
        return prev + 1;
      });
    }, 400);
  }, [medicalFile]);

  const handleMedicalUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setMedicalFile(file.name);
  };

  const handleInsuranceUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setInsuranceFile(file.name);
  };

  return (
    <div className="animate-fade-in-up space-y-6 max-w-5xl mx-auto">
      <AnimatePresence mode="wait">

        {/* ════════════════════════════════════ */}
        {/* ── STEP 1: WELCOME ──────────────── */}
        {/* ════════════════════════════════════ */}
        {step === "welcome" && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="space-y-8"
          >
            {/* Hero */}
            <div className="text-center pt-8 pb-2">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-blue to-accent-purple mb-6"
              >
                <Heart className="h-8 w-8 text-white" />
              </motion.div>
              <h1 className="text-3xl font-bold tracking-tight mb-3">
                Welcome to <span className="gradient-text">MediFi</span>
              </h1>
              <p className="text-muted text-base max-w-2xl mx-auto leading-relaxed">
                MediFi is an AI-powered healthcare finance platform that analyzes your medical reports
                and insurance policies through <span className="text-foreground font-medium">5 specialized AI agents</span> to
                generate comprehensive financial plans, identify cost-saving opportunities,
                and automate insurance claim processing — all in seconds.
              </p>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  icon: FileText,
                  title: "Upload Reports",
                  desc: "Upload your medical reports and insurance documents securely.",
                  accent: "accent-blue",
                },
                {
                  icon: Cpu,
                  title: "5 AI Agents Analyze",
                  desc: "Authentication, diagnosis, insurance, risk, and financial agents work in parallel.",
                  accent: "accent-purple",
                },
                {
                  icon: Download,
                  title: "Download Results",
                  desc: "Get a comprehensive AI-generated report with financial recommendations.",
                  accent: "accent-green",
                },
              ].map((card, i) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="glass-card p-5 text-center"
                  >
                    <div className={`h-10 w-10 rounded-xl bg-${card.accent}/10 flex items-center justify-center mx-auto mb-3`}>
                      <Icon className={`h-5 w-5 text-${card.accent}`} />
                    </div>
                    <h3 className="text-sm font-semibold mb-1">{card.title}</h3>
                    <p className="text-xs text-muted leading-relaxed">{card.desc}</p>
                  </motion.div>
                );
              })}
            </div>

            {/* CTA Button */}
            <div className="text-center pt-2">
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                onClick={() => setStep("upload")}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent-blue to-accent-purple px-8 py-3 text-sm font-semibold text-white hover:opacity-90 active:scale-[0.98] transition-all"
              >
                Get Started <ArrowRight className="h-4 w-4" />
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* ════════════════════════════════════ */}
        {/* ── STEP 2: UPLOAD ───────────────── */}
        {/* ════════════════════════════════════ */}
        {step === "upload" && (
          <motion.div
            key="upload"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="space-y-6"
          >
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Upload Your <span className="gradient-text">Documents</span>
              </h1>
              <p className="mt-1 text-sm text-muted">
                Upload your medical report and insurance policy (if available) to begin AI analysis.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Medical Report Upload */}
              <div
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  const file = e.dataTransfer.files[0];
                  if (file) setMedicalFile(file.name);
                }}
                onClick={() => medicalInputRef.current?.click()}
                className={`
                  glass-card cursor-pointer flex flex-col items-center justify-center py-14 px-6 text-center transition-all duration-300
                  ${medicalFile ? "border-accent-green/40 bg-accent-green/5" : isDragging ? "border-accent-blue bg-accent-blue/5 scale-[1.01]" : ""}
                `}
              >
                <input
                  ref={medicalInputRef}
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleMedicalUpload}
                  className="hidden"
                />
                {medicalFile ? (
                  <>
                    <CheckCircle2 className="h-10 w-10 text-accent-green mb-3" />
                    <h3 className="text-sm font-semibold text-accent-green">Medical Report Uploaded</h3>
                    <p className="text-xs text-muted mt-1 truncate max-w-[200px]">{medicalFile}</p>
                  </>
                ) : (
                  <>
                    <div className="h-14 w-14 rounded-2xl bg-accent-blue/10 flex items-center justify-center mb-4">
                      <FileUp className="h-6 w-6 text-accent-blue" />
                    </div>
                    <h3 className="text-sm font-semibold">Medical Report <span className="text-accent-rose">*</span></h3>
                    <p className="text-xs text-muted mt-1">Drag & drop or click to upload</p>
                    <div className="flex gap-2 mt-3">
                      {["PDF", "JPG", "PNG"].map((f) => (
                        <span key={f} className="text-[10px] font-semibold rounded-full border border-border px-2.5 py-0.5 text-muted">{f}</span>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Insurance Policy Upload */}
              <div
                onClick={() => insuranceInputRef.current?.click()}
                className={`
                  glass-card cursor-pointer flex flex-col items-center justify-center py-14 px-6 text-center transition-all duration-300
                  ${insuranceFile ? "border-accent-green/40 bg-accent-green/5" : ""}
                `}
              >
                <input
                  ref={insuranceInputRef}
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleInsuranceUpload}
                  className="hidden"
                />
                {insuranceFile ? (
                  <>
                    <CheckCircle2 className="h-10 w-10 text-accent-green mb-3" />
                    <h3 className="text-sm font-semibold text-accent-green">Insurance Policy Uploaded</h3>
                    <p className="text-xs text-muted mt-1 truncate max-w-[200px]">{insuranceFile}</p>
                  </>
                ) : (
                  <>
                    <div className="h-14 w-14 rounded-2xl bg-accent-purple/10 flex items-center justify-center mb-4">
                      <Shield className="h-6 w-6 text-accent-purple" />
                    </div>
                    <h3 className="text-sm font-semibold">Insurance Policy <span className="text-muted text-xs font-normal">(Optional)</span></h3>
                    <p className="text-xs text-muted mt-1">Upload your insurance document if available</p>
                    <div className="flex gap-2 mt-3">
                      {["PDF", "JPG", "PNG"].map((f) => (
                        <span key={f} className="text-[10px] font-semibold rounded-full border border-border px-2.5 py-0.5 text-muted">{f}</span>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={startProcessing}
                disabled={!medicalFile}
                className={`
                  inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all
                  ${medicalFile
                    ? "bg-gradient-to-r from-accent-blue to-accent-purple text-white hover:opacity-90 active:scale-[0.98]"
                    : "bg-white/[0.05] text-muted cursor-not-allowed border border-border"
                  }
                `}
              >
                <Sparkles className="h-4 w-4" /> Start AI Analysis
              </button>
              <button
                onClick={() => setStep("welcome")}
                className="rounded-xl border border-border px-4 py-3 text-sm text-muted hover:text-foreground hover:bg-card transition-all"
              >
                Back
              </button>
            </div>
          </motion.div>
        )}

        {/* ════════════════════════════════════ */}
        {/* ── STEP 3: PROCESSING ───────────── */}
        {/* ════════════════════════════════════ */}
        {step === "processing" && (
          <motion.div
            key="processing"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            className="glass-card p-10 flex flex-col items-center text-center"
          >
            {/* Orbiting animation */}
            <div className="relative h-20 w-20 mb-6">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-accent-blue/30 animate-spin" style={{ animationDuration: "8s" }} />
              <div className="absolute inset-2 rounded-full border border-accent-purple/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="h-7 w-7 text-accent-blue" />
              </div>
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="absolute top-1/2 left-1/2 h-2.5 w-2.5 -ml-[5px] -mt-[5px] rounded-full bg-accent-purple animate-orbit"
                  style={{ animationDelay: `${i * 1}s`, animationDuration: "3s" }}
                />
              ))}
            </div>

            <h3 className="text-lg font-semibold gradient-text mb-2">
              AI Agents Processing
            </h3>
            <p className="text-sm text-muted mb-8">
              5 specialized agents are analyzing your documents…
            </p>

            {/* Steps */}
            <div className="w-full max-w-sm space-y-3 text-left">
              {processingSteps.map((s, i) => {
                const StepIcon = s.icon;
                const done = i < currentAgent;
                const active = i === currentAgent;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm transition-all ${
                      active
                        ? "bg-accent-blue/10 border border-accent-blue/30 text-accent-blue"
                        : done
                        ? "text-accent-green"
                        : "text-muted/40"
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="h-4 w-4 text-accent-green" />
                    ) : active ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <StepIcon className="h-4 w-4" />
                    )}
                    <span className={done ? "line-through opacity-60" : ""}>{s.label}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* ════════════════════════════════════ */}
        {/* ── STEP 4: REPORT ───────────────── */}
        {/* ════════════════════════════════════ */}
        {step === "report" && (
          <motion.div
            key="report"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            {/* Auth Badge */}
            <div className="glass-card p-4 flex items-center gap-3 border border-accent-green/20">
              <div className="h-9 w-9 rounded-xl bg-accent-green/10 flex items-center justify-center">
                <Shield className="h-4 w-4 text-accent-green" />
              </div>
              <div>
                <p className="text-sm font-semibold text-accent-green">
                  AUTHENTICATED: Document Source Verified
                </p>
                <p className="text-xs text-muted mt-0.5">
                  No metadata anomalies · Hospital ledger confirmed
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Report Body */}
              <div className="lg:col-span-2 glass-card p-6 space-y-5">
                <h2 className="text-lg font-bold">AI-Generated Analysis Report</h2>

                <div className="space-y-3 text-sm leading-relaxed text-foreground/80">
                  <p>
                    Patient presents with{" "}
                    <span className="rounded-md bg-accent-amber/15 text-accent-amber px-1.5 py-0.5 font-semibold">
                      Acute Appendicitis
                    </span>{" "}
                    as confirmed by the Diagnosis Agent. CT scan analysis shows mild periappendiceal fat stranding with no abscess formation.
                    Surgical intervention is recommended.
                  </p>
                  <p>
                    The Insurance Agent identified{" "}
                    <span className="rounded-md bg-accent-cyan/15 text-accent-cyan px-1.5 py-0.5 font-semibold">
                      Policy #99283-X
                    </span>{" "}
                    covering 85% of surgery costs. Pre-authorization has been initiated.
                  </p>
                  <p>
                    Risk Assessment Agent flagged elevated CRP levels (142mg/L) indicating possible perforation risk.
                    Priority has been escalated for immediate intervention.
                  </p>
                  <p>
                    <strong>Financial Summary:</strong>{" "}
                    Estimated total cost: <span className="text-foreground font-semibold">$5,000</span>.
                    Insurance covers <span className="text-accent-green font-semibold">$4,200</span>.
                    NGO match found for gap funding of <span className="text-accent-purple font-semibold">$550</span>.
                    Your estimated out-of-pocket: <span className="text-accent-amber font-semibold">$250</span>.
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="rounded-xl border border-border bg-white/[0.02] p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Zap className="h-4 w-4 text-accent-blue" />
                    <h4 className="font-semibold text-sm">Actions</h4>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent-blue to-accent-purple px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 active:scale-[0.98] transition-all"
                    >
                      <Download className="h-4 w-4" /> Download Report
                    </button>
                    <button
                      onClick={() => {
                        setStep("upload");
                        setMedicalFile(null);
                        setInsuranceFile(null);
                      }}
                      className="rounded-xl border border-border px-4 py-2.5 text-sm text-muted hover:text-foreground hover:bg-card transition-all"
                    >
                      Upload New Documents
                    </button>
                  </div>
                </div>
              </div>

              {/* Agent Trail */}
              <div className="glass-card p-5 space-y-4">
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-accent-purple" />
                  <h4 className="text-sm font-semibold">Agent Trail</h4>
                </div>
                <div className="space-y-3">
                  {reportAgents.map((agent, i) => (
                    <motion.div
                      key={agent.name}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-3 rounded-lg p-2.5 bg-white/[0.02] border border-border"
                    >
                      <div className={`h-2 w-2 rounded-full ${agent.color} pulse-dot`} />
                      <div>
                        <p className="text-xs font-semibold">{agent.name}</p>
                        <p className="text-[10px] text-muted">{agent.status}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Uploaded Files Summary */}
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-[10px] uppercase tracking-widest text-muted mb-2">
                    Uploaded Documents
                  </p>
                  <div className="space-y-2">
                    {medicalFile && (
                      <div className="flex items-center gap-2 text-[11px] text-muted">
                        <FileText className="h-3 w-3 text-accent-blue" />
                        <span className="truncate">{medicalFile}</span>
                      </div>
                    )}
                    {insuranceFile && (
                      <div className="flex items-center gap-2 text-[11px] text-muted">
                        <Shield className="h-3 w-3 text-accent-purple" />
                        <span className="truncate">{insuranceFile}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
