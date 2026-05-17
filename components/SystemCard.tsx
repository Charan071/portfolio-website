"use client";

import { useState } from "react";

interface System {
  id: string;
  name: string;
  type: string;
  description: string;
  status: string;
  classified: boolean;
  problem?: string;
  approach?: string;
  tech?: string[];
  liveUrl?: string;
  diagramSrc?: string;
  screenshotSrc?: string;
}

export default function SystemCard({ system }: { system: System }) {
  const [open, setOpen] = useState(false);

  if (system.classified) {
    return (
      <div className="bg-[#030303] grid lg:grid-cols-[120px_1fr_200px] gap-8 p-8 items-center">
        <div className="text-[#333] text-sm">[{system.id}]</div>
        <div>
          <div className="text-xs text-[#2A2A2A] tracking-[0.3em] uppercase mb-4">
            ACCESS RESTRICTED // NDA // {system.type}
          </div>
          <div className="h-7 bg-[#0D0D0D] w-52 mb-5" />
          <div className="space-y-2">
            <div className="h-2.5 bg-[#080808] w-full" />
            <div className="h-2.5 bg-[#080808] w-4/5" />
            <div className="h-2.5 bg-[#080808] w-2/3" />
          </div>
        </div>
        <div className="flex lg:justify-end">
          <div className="border border-[#1A1A1A] px-4 py-2 text-xs tracking-[0.3em] text-[#2A2A2A]">
            [CLASSIFIED]
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`bg-[#030303] border transition-all duration-300 ${
        open ? "border-[#EDEDED]" : "border-transparent hover:border-[#333]"
      }`}
    >
      {/* Header — clickable */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left grid lg:grid-cols-[120px_1fr_200px_48px] gap-8 p-8 items-center group cursor-pointer"
      >
        <div className="text-[#555] text-sm font-mono">[{system.id}]</div>
        <div className="text-left">
          <div className="text-xs text-[#444] tracking-[0.2em] uppercase mb-2 font-mono">
            {system.type}
          </div>
          <h3 className="text-2xl tracking-[-0.04em] mb-3 font-mono">
            {system.name}
          </h3>
          <p className="text-[#7A7A7A] max-w-xl leading-relaxed font-sans text-sm">
            {system.description}
          </p>
        </div>
        <div className="flex lg:justify-end">
          <div
            className={`border px-4 py-2 text-xs tracking-[0.2em] font-mono ${
              system.status === "SHIPPED"
                ? "border-[#EDEDED] text-[#EDEDED]"
                : system.status === "PLANNING"
                ? "border-[#1A1A1A] text-[#444]"
                : "border-[#1F1F1F] text-[#888]"
            }`}
          >
            {system.status}
          </div>
        </div>
        <div
          className={`text-[#555] text-sm transition-transform duration-300 flex justify-end ${
            open ? "rotate-180" : ""
          }`}
        >
          ↓
        </div>
      </button>

      {/* Expanded panel */}
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-[#1A1A1A] p-8 grid lg:grid-cols-2 gap-10">
            {/* Left — text */}
            <div className="space-y-8">
              {system.problem && (
                <div>
                  <div className="text-xs text-[#555] uppercase tracking-[0.3em] mb-3 font-mono">
                    Problem
                  </div>
                  <p className="text-[#7A7A7A] font-sans text-sm leading-relaxed">
                    {system.problem}
                  </p>
                </div>
              )}
              {system.approach && (
                <div>
                  <div className="text-xs text-[#555] uppercase tracking-[0.3em] mb-3 font-mono">
                    Approach
                  </div>
                  <p className="text-[#7A7A7A] font-sans text-sm leading-relaxed">
                    {system.approach}
                  </p>
                </div>
              )}
              {system.tech && system.tech.length > 0 && (
                <div>
                  <div className="text-xs text-[#555] uppercase tracking-[0.3em] mb-3 font-mono">
                    Stack
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {system.tech.map((t) => (
                      <span
                        key={t}
                        className="border border-[#1A1A1A] px-3 py-1.5 text-xs text-[#666] tracking-[0.1em] font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {system.liveUrl && (
                <div>
                  <div className="text-xs text-[#555] uppercase tracking-[0.3em] mb-3 font-mono">
                    Live
                  </div>
                  <a
                    href={system.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 border border-[#EDEDED] px-5 py-2.5 text-xs tracking-[0.2em] text-[#EDEDED] hover:bg-[#EDEDED] hover:text-black transition-all duration-300 font-mono"
                  >
                    VIEW LIVE ↗
                  </a>
                </div>
              )}
            </div>

            {/* Right — visuals */}
            <div className="space-y-5">
              <div>
                <div className="text-xs text-[#555] uppercase tracking-[0.3em] mb-3 font-mono">
                  Architecture
                </div>
                {system.diagramSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={system.diagramSrc}
                    alt={`${system.name} architecture diagram`}
                    className="w-full border border-[#1A1A1A] object-cover"
                  />
                ) : (
                  <div className="border border-dashed border-[#1A1A1A] flex flex-col items-center justify-center min-h-[160px] gap-2 text-[#2A2A2A]">
                    <span className="text-xs uppercase tracking-[0.2em] font-mono">
                      Diagram
                    </span>
                    <span className="text-xs text-[#1A1A1A] font-mono">
                      add to /public/diagrams/
                    </span>
                  </div>
                )}
              </div>
              <div>
                <div className="text-xs text-[#555] uppercase tracking-[0.3em] mb-3 font-mono">
                  Preview
                </div>
                {system.screenshotSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={system.screenshotSrc}
                    alt={`${system.name} screenshot`}
                    className="w-full border border-[#1A1A1A] object-cover"
                  />
                ) : (
                  <div className="border border-dashed border-[#1A1A1A] flex flex-col items-center justify-center min-h-[120px] gap-2 text-[#2A2A2A]">
                    <span className="text-xs uppercase tracking-[0.2em] font-mono">
                      Screenshot
                    </span>
                    <span className="text-xs text-[#1A1A1A] font-mono">
                      add to /public/screenshots/
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
