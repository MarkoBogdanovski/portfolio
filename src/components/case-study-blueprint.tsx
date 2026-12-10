"use client";

import type {
  CaseStudyBoundaryLayer,
  CaseStudyFlowStep,
} from "@/data/case-study-types";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface CaseStudyBlueprintProps {
  projectName: string;
  projectType: string;
  experienceSteps: readonly CaseStudyFlowStep[];
  boundaryLayers: readonly CaseStudyBoundaryLayer[];
  trustBoundarySummary: string;
}

export function CaseStudyBlueprint({
  projectName,
  projectType,
  experienceSteps,
  boundaryLayers,
  trustBoundarySummary,
}: CaseStudyBlueprintProps) {
  const [activeView, setActiveView] = useState<"flow" | "boundary">("flow");
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [activeLayerIdx, setActiveLayerIdx] = useState(1);

  const selectedStep = experienceSteps[activeStepIdx] ?? experienceSteps[0];
  const selectedLayer = boundaryLayers[activeLayerIdx] ?? boundaryLayers[0];

  return (
    <div className="rounded-2xl border border-[#272727] bg-[#0A0A0A] p-4 sm:p-6 text-[#FAFAFA] dark:bg-[#181818]">
      <div className="flex flex-col gap-4 border-b border-[#272727] pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="font-mono caption-4 uppercase tracking-wider text-[#A3A3A3]">
            Interactive System Blueprint
          </p>
          <p className="body-5 text-[#D4D4D4]">
            {projectName} · {projectType}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Blueprint view selector"
          className="inline-flex w-full rounded-lg border border-[#272727] bg-[#141414] p-1 sm:w-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeView === "flow"}
            onClick={() => setActiveView("flow")}
            className={cn(
              "flex-1 sm:flex-none rounded-md px-3 py-1.5 caption-3 transition-colors duration-300 ease-monograph active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              activeView === "flow"
                ? "bg-[#FAFAFA] text-[#0A0A0A]"
                : "text-[#A3A3A3] hover:text-[#FAFAFA]"
            )}
          >
            Experience flow
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeView === "boundary"}
            onClick={() => setActiveView("boundary")}
            className={cn(
              "flex-1 sm:flex-none rounded-md px-3 py-1.5 caption-3 transition-colors duration-300 ease-monograph active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              activeView === "boundary"
                ? "bg-[#FAFAFA] text-[#0A0A0A]"
                : "text-[#A3A3A3] hover:text-[#FAFAFA]"
            )}
          >
            Trust boundary
          </button>
        </div>
      </div>

      {activeView === "flow" ? (
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
          <div className="space-y-2 lg:col-span-6">
            {experienceSteps.map((item, idx) => {
              const isSelected = idx === activeStepIdx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-3 text-left transition-colors duration-300 ease-monograph active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    isSelected
                      ? "border-[#525252] bg-[#1F1F1F] text-[#FAFAFA]"
                      : "border-[#272727] bg-[#141414] text-[#A3A3A3] hover:border-[#3F3F46] hover:text-[#FAFAFA]"
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={cn(
                        "font-mono caption-3 shrink-0",
                        isSelected ? "text-[#3B82F6]" : "text-[#737373]"
                      )}
                    >
                      {item.step}
                    </span>
                    <span className="body-5 truncate">{item.title}</span>
                  </div>
                  <span className="font-mono caption-5 shrink-0 text-[#A3A3A3]">
                    {item.actor}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-[#272727] bg-[#141414] p-5 lg:col-span-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono caption-4 uppercase tracking-wider text-[#3B82F6]">
                  Step {selectedStep.step} of{" "}
                  {String(experienceSteps.length).padStart(2, "0")}
                </span>
                <span className="rounded-md border border-[#272727] bg-[#1F1F1F] px-2.5 py-1 font-mono caption-5 text-[#D4D4D4]">
                  {selectedStep.actor}
                </span>
              </div>

              <h3 className="heading-5 text-[#FAFAFA]">{selectedStep.title}</h3>

              <p className="body-3 text-[#D4D4D4]">{selectedStep.detail}</p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#272727] pt-3">
              <span className="font-mono caption-5 text-[#A3A3A3]">
                Select any stage to inspect the workflow
              </span>
              <div className="flex items-center gap-1.5">
                {experienceSteps.map((step, idx) => (
                  <button
                    key={step.step}
                    type="button"
                    aria-label={`Inspect step ${step.step}: ${step.title}`}
                    onClick={() => setActiveStepIdx(idx)}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300 ease-monograph focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                      idx === activeStepIdx
                        ? "w-6 bg-[#FAFAFA]"
                        : "w-2 bg-[#3F3F46] hover:bg-[#737373]"
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
          <div className="space-y-2 lg:col-span-5">
            {boundaryLayers.map((layer, idx) => {
              const isSelected = idx === activeLayerIdx;
              return (
                <button
                  key={layer.layer}
                  type="button"
                  onClick={() => setActiveLayerIdx(idx)}
                  className={cn(
                    "flex w-full flex-col gap-1 rounded-lg border px-3.5 py-3 text-left transition-colors duration-300 ease-monograph active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    isSelected
                      ? "border-[#525252] bg-[#1F1F1F] text-[#FAFAFA]"
                      : "border-[#272727] bg-[#141414] text-[#A3A3A3] hover:border-[#3F3F46] hover:text-[#FAFAFA]"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="body-5 text-[#FAFAFA]">{layer.layer}</span>
                    <span className="font-mono caption-4 text-[#3B82F6]">
                      0{idx + 1}
                    </span>
                  </div>
                  <span className="caption-5 text-[#A3A3A3]">{layer.role}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-[#272727] bg-[#141414] p-5 lg:col-span-7">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono caption-4 uppercase tracking-wider text-[#3B82F6]">
                  Boundary Layer 0{activeLayerIdx + 1}
                </span>
                <span className="rounded-md border border-[#272727] bg-[#1F1F1F] px-2.5 py-1 font-mono caption-5 text-[#D4D4D4]">
                  {selectedLayer.role}
                </span>
              </div>

              <h3 className="heading-5 text-[#FAFAFA]">{selectedLayer.layer}</h3>

              <ul className="space-y-2">
                {selectedLayer.controls.map((control) => (
                  <li
                    key={control}
                    className="flex items-start gap-2.5 rounded-md border border-[#272727] bg-[#1B1B1B] px-3 py-2.5"
                  >
                    <span
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-[#3B82F6]"
                      aria-hidden="true"
                    />
                    <span className="body-6 text-[#D4D4D4]">{control}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-5 border-t border-[#272727] pt-3 caption-5 text-[#A3A3A3]">
              {trustBoundarySummary}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
