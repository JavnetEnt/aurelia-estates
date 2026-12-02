"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  Compass,
  Layers,
  Waves,
  Home,
  Sparkles,
  Play,
  RotateCcw,
  MapPin,
  Sofa,
  BedDouble,
} from "lucide-react";
import Navbar from "./Navbar";

const TOTAL_STEPS = 96;
const EXTERIOR_COMPLETE_STEP = 48;

const ASSET_PATH = (index: number) =>
  `/frames/ezgif-frame-${String(index).padStart(3, "0")}.jpg`;

interface Milestone {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  targetStep: number;
  icon: React.ReactNode;
  side: "left" | "right";
  valuation: string;
}

const MILESTONES: Milestone[] = [
  {
    id: "land",
    step: "00",
    title: "Cleared Plot",
    subtitle: "Bare land with site earthworks",
    targetStep: 1,
    icon: <MapPin className="w-4 h-4" />,
    side: "left",
    valuation: "$120,000",
  },
  {
    id: "foundation",
    step: "01",
    title: "Foundation & Slab",
    subtitle: "Substructure & initial base work",
    targetStep: 10,
    icon: <Compass className="w-4 h-4" />,
    side: "left",
    valuation: "$185,000",
  },
  {
    id: "structure",
    step: "02",
    title: "Duplex Structure",
    subtitle: "Ground & upper twin structure rising",
    targetStep: 22,
    icon: <Layers className="w-4 h-4" />,
    side: "left",
    valuation: "$265,000",
  },
  {
    id: "facade",
    step: "03",
    title: "Exterior & Pool Deck",
    subtitle: "Facade enclosed & pool area forming",
    targetStep: 36,
    icon: <Waves className="w-4 h-4" />,
    side: "right",
    valuation: "$355,000",
  },
  {
    id: "duplex",
    step: "04",
    title: "Completed Exterior",
    subtitle: "Finished home, pool, lawn & palms",
    targetStep: EXTERIOR_COMPLETE_STEP,
    icon: <Home className="w-4 h-4" />,
    side: "right",
    valuation: "$450,000",
  },
  {
    id: "lounge",
    step: "05",
    title: "Living Lounge",
    subtitle: "Double-height seating & pool view",
    targetStep: 72,
    icon: <Sofa className="w-4 h-4" />,
    side: "right",
    valuation: "$450,000",
  },
  {
    id: "dining",
    step: "06",
    title: "Dining & Interior",
    subtitle: "Open-plan dining & luxury finishes",
    targetStep: TOTAL_STEPS,
    icon: <BedDouble className="w-4 h-4" />,
    side: "right",
    valuation: "$450,000",
  },
];

export default function ConstructionHero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const bufferRef = useRef<HTMLImageElement[]>([]);
  const currentStepRef = useRef<number>(1);
  const targetStepRef = useRef<number>(1);
  const animationReqRef = useRef<number | null>(null);

  const [loadedCount, setLoadedCount] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [activeMilestoneId, setActiveMilestoneId] = useState<string>("land");
  const [timelinePos, setTimelinePos] = useState<number>(1);

  const renderViewport = useCallback((stepIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const clampedIndex = Math.max(1, Math.min(TOTAL_STEPS, Math.round(stepIndex)));
    const source = bufferRef.current[clampedIndex - 1];
    if (!source || !source.complete || source.naturalWidth === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const canvasRatio = rect.width / rect.height;
    const sourceRatio = source.naturalWidth / source.naturalHeight;
    let drawWidth = rect.width;
    let drawHeight = rect.height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > sourceRatio) {
      drawHeight = rect.width / sourceRatio;
      offsetY = (rect.height - drawHeight) / 2;
    } else {
      drawWidth = rect.height * sourceRatio;
      offsetX = (rect.width - drawWidth) / 2;
    }

    ctx.clearRect(0, 0, rect.width, rect.height);
    ctx.drawImage(source, offsetX, offsetY, drawWidth, drawHeight);
    ctx.restore();
  }, []);

  useEffect(() => {
    let mounted = true;
    const preloaded: HTMLImageElement[] = new Array(TOTAL_STEPS);
    let count = 0;

    for (let i = 1; i <= TOTAL_STEPS; i++) {
      const asset = new Image();
      asset.src = ASSET_PATH(i);
      asset.onload = () => {
        if (!mounted) return;
        count++;
        setLoadedCount(count);
        if (i === 1) {
          renderViewport(1);
        }
        if (count === TOTAL_STEPS) {
          setIsReady(true);
        }
      };
      asset.onerror = () => {
        if (!mounted) return;
        count++;
        setLoadedCount(count);
        if (count === TOTAL_STEPS) setIsReady(true);
      };
      preloaded[i - 1] = asset;
    }

    bufferRef.current = preloaded;

    const handleResize = () => renderViewport(currentStepRef.current);
    window.addEventListener("resize", handleResize);

    return () => {
      mounted = false;
      window.removeEventListener("resize", handleResize);
      if (animationReqRef.current) cancelAnimationFrame(animationReqRef.current);
    };
  }, [renderViewport]);

  const animateToTarget = useCallback(() => {
    const current = currentStepRef.current;
    const target = targetStepRef.current;
    const diff = target - current;

    if (Math.abs(diff) < 0.15) {
      currentStepRef.current = target;
      setTimelinePos(target);
      renderViewport(target);
      animationReqRef.current = null;
      return;
    }

    // Smooth cinematic camera easing
    const delta = diff * 0.085;
    const nextStep =
      Math.abs(delta) < 0.25 ? current + Math.sign(diff) * 0.25 : current + delta;

    currentStepRef.current = nextStep;
    setTimelinePos(Math.round(nextStep));
    renderViewport(nextStep);

    animationReqRef.current = requestAnimationFrame(animateToTarget);
  }, [renderViewport]);

  const handleSelectMilestone = (milestone: Milestone) => {
    setActiveMilestoneId(milestone.id);
    targetStepRef.current = milestone.targetStep;

    if (!animationReqRef.current) {
      animationReqRef.current = requestAnimationFrame(animateToTarget);
    }
  };

  const handleScrubTimeline = (val: number) => {
    if (animationReqRef.current) {
      cancelAnimationFrame(animationReqRef.current);
      animationReqRef.current = null;
    }
    currentStepRef.current = val;
    targetStepRef.current = val;
    setTimelinePos(val);
    renderViewport(val);

    // Sync active milestone highlight automatically while dragging
    const closest = [...MILESTONES].reverse().find((m) => val >= m.targetStep);
    if (closest) setActiveMilestoneId(closest.id);
  };

  const handleFullTimelapse = () => {
    if (Math.round(currentStepRef.current) >= TOTAL_STEPS - 1) {
      currentStepRef.current = 1;
      renderViewport(1);
    }
    setActiveMilestoneId("dining");
    targetStepRef.current = TOTAL_STEPS;
    if (!animationReqRef.current) {
      animationReqRef.current = requestAnimationFrame(animateToTarget);
    }
  };

  const leftMilestones = MILESTONES.filter((m) => m.side === "left");
  const rightMilestones = MILESTONES.filter((m) => m.side === "right");
  const activeMilestone =
    MILESTONES.find((m) => m.id === activeMilestoneId) || MILESTONES[0];
  const loadPercentage = Math.round((loadedCount / TOTAL_STEPS) * 100);
  const progressPercentage = Math.round(
    ((timelinePos - 1) / (TOTAL_STEPS - 1)) * 100
  );

  const renderDesktopMilestoneButton = (item: Milestone) => {
    const isActive = activeMilestoneId === item.id;
    return (
      <button
        key={item.id}
        type="button"
        onClick={() => handleSelectMilestone(item)}
        className={`group text-left p-2.5 rounded-2xl border backdrop-blur-xl transition-all duration-300 flex items-center gap-3 w-full cursor-pointer ${
          isActive
            ? "bg-amber-500/20 border-amber-400 shadow-[0_0_24px_rgba(251,191,36,0.25)]"
            : "bg-neutral-950/75 border-white/15 hover:border-white/40 hover:bg-neutral-900/85"
        }`}
      >
        <div
          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
            isActive
              ? "bg-amber-400 text-neutral-950"
              : "bg-white/10 text-white group-hover:bg-white/20"
          }`}
        >
          {item.icon}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400">
              Stage {item.step}
            </span>
            <span className="text-[11px] font-semibold text-neutral-300">
              • {item.valuation}
            </span>
          </div>
          <p className="font-semibold text-sm text-white truncate">
            {item.title}
          </p>
          <p className="text-xs text-neutral-400 truncate">
            {item.subtitle}
          </p>
        </div>
      </button>
    );
  };

  return (
    <section className="relative w-full min-h-[88svh] lg:min-h-screen bg-neutral-950 text-white overflow-hidden select-none flex flex-col justify-between">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/25 to-black/90 z-10 pointer-events-none" />

      {!isReady && (
        <div className="absolute inset-0 z-50 bg-neutral-950/95 backdrop-blur-md flex flex-col items-center justify-center px-4">
          <p className="text-xs uppercase tracking-[0.25em] text-amber-400 mb-3 text-center">
            Initializing 3D Architectural Environment
          </p>
          <div className="w-56 sm:w-64 h-1 bg-neutral-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-400 transition-all duration-150"
              style={{ width: `${loadPercentage}%` }}
            />
          </div>
          <p className="text-neutral-400 text-xs mt-2 font-mono">
            {loadPercentage}%
          </p>
        </div>
      )}

      <Navbar transparent />

      {/* MAIN HERO CONTENT */}
      <div className="relative z-20 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 my-auto py-4 flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-6">
        {/* DESKTOP LEFT COLUMN */}
        <div className="hidden lg:flex lg:w-72 flex-col gap-2.5">
          {leftMilestones.map(renderDesktopMilestoneButton)}
        </div>

        {/* CENTER HEADLINE */}
        <div className="max-w-xl text-center px-1 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-[10px] sm:text-xs tracking-widest uppercase text-amber-300 mb-2.5">
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Interactive Architectural Walkthrough
          </span>
          <h1 className="text-3xl sm:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.1]">
            From Bare Earth to{" "}
            <span className="text-amber-400">Architectural Icon.</span>
          </h1>
          <p className="text-neutral-200 text-xs sm:text-sm md:text-base mt-2.5 max-w-lg mx-auto">
            Select a milestone or drag the timeline to watch the duplex rise and step inside.
          </p>
        </div>

        {/* MOBILE HORIZONTAL STAGE CHIPS */}
        <div className="flex lg:hidden w-full overflow-x-auto gap-2 pb-1 no-scrollbar">
          {MILESTONES.map((item) => {
            const isActive = activeMilestoneId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectMilestone(item)}
                className={`shrink-0 px-3.5 py-2 rounded-xl border backdrop-blur-xl text-left transition flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? "bg-amber-400 text-neutral-950 border-amber-400 font-semibold"
                    : "bg-neutral-950/80 text-white border-white/15"
                }`}
              >
                <span className="text-[10px] font-mono opacity-80">{item.step}</span>
                <span className="text-xs whitespace-nowrap">{item.title}</span>
              </button>
            );
          })}
        </div>

        {/* DESKTOP RIGHT COLUMN */}
        <div className="hidden lg:flex lg:w-72 flex-col gap-2.5">
          {rightMilestones.map(renderDesktopMilestoneButton)}
        </div>
      </div>

      {/* BOTTOM TELEMETRY, TIMELINE SCRUBBER & CONTROLS */}
      <div className="relative z-20 px-4 sm:px-6 lg:px-10 pb-4 sm:pb-6">
        <div className="max-w-5xl mx-auto rounded-2xl bg-neutral-950/85 border border-white/15 backdrop-blur-xl p-3.5 sm:p-4 flex flex-col gap-3">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-4 sm:gap-6 w-full md:w-auto justify-between md:justify-start">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-neutral-400 block">
                  Current Phase
                </span>
                <span className="text-xs sm:text-sm font-semibold text-white">
                  {activeMilestone.title}
                </span>
              </div>
              <div className="h-7 w-px bg-white/10" />
              <div>
                <span className="text-[10px] uppercase tracking-wider text-neutral-400 block">
                  Est. Value
                </span>
                <span className="text-xs sm:text-sm font-bold text-amber-400">
                  {activeMilestone.valuation}
                </span>
              </div>
              <div className="h-7 w-px bg-white/10" />
              <div>
                <span className="text-[10px] uppercase tracking-wider text-neutral-400 block">
                  Completion
                </span>
                <span className="text-xs sm:text-sm font-mono text-neutral-300">
                  {progressPercentage}%
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 w-full md:w-auto justify-end">
              <button
                type="button"
                onClick={() => handleSelectMilestone(MILESTONES[0])}
                className="flex-1 md:flex-initial justify-center px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-medium flex items-center gap-1.5 transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
              <button
                type="button"
                onClick={handleFullTimelapse}
                className="flex-[2] md:flex-initial justify-center px-4 sm:px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition shadow-lg shadow-amber-500/20 cursor-pointer whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5 fill-current" /> Build & Tour
              </button>
            </div>
          </div>

          {/* CONTINUOUS TIMELINE SCRUBBER */}
          <input
            type="range"
            aria-label="Architectural timeline scrubber"
            min={1}
            max={TOTAL_STEPS}
            value={timelinePos}
            onChange={(e) => handleScrubTimeline(Number(e.target.value))}
            className="w-full h-1.5 accent-amber-400 bg-white/15 rounded-lg cursor-pointer"
          />
        </div>
      </div>
    </section>
  );
}
