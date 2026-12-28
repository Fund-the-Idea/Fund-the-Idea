"use client";

import React from "react";
import {
  FileText,
  SearchCheck,
  Handshake,
  Code2,
  Rocket,
} from "lucide-react";
import { PROCESS_STEPS } from "@/data/content";
import {
  FrameSequenceHero,
  type FrameSequenceStep,
} from "@/components/ui/mac-book-neo-hero";

const PROCESS_STEP_IMAGES = [
  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85",
];

const STEP_COLORS = ["#d24b3e", "#fd9d82", "#7fc9f0", "#2f6b44", "#b93f33"];

const STEP_ICONS = [
  <FileText key="1" size={16} />,
  <SearchCheck key="2" size={16} />,
  <Handshake key="3" size={16} />,
  <Code2 key="4" size={16} />,
  <Rocket key="5" size={16} />,
];

const STEPS: FrameSequenceStep[] = PROCESS_STEPS.map((step, idx) => {
  const total = PROCESS_STEPS.length;
  const from = idx / total;
  const to = idx === total - 1 ? 1.01 : (idx + 1) / total;
  return {
    from,
    to,
    color: STEP_COLORS[idx % STEP_COLORS.length],
    num: String(step.step).padStart(2, "0"),
    total: String(total).padStart(2, "0"),
    icon: STEP_ICONS[idx],
    title: `${step.label}: ${step.title}`,
    description: step.description,
    label: step.title,
  };
});

const framePath = (i: number) =>
  PROCESS_STEP_IMAGES[(i - 1) % PROCESS_STEP_IMAGES.length];

export function ProcessFrameHero() {
  return (
    <FrameSequenceHero
      frameCount={PROCESS_STEP_IMAGES.length}
      framePath={framePath}
      eagerCount={PROCESS_STEP_IMAGES.length}
      scrollHeight="360vh"
      title={
        <>
          <span className="fsh-title-dark">From idea to</span>{" "}
          <span className="fsh-title-rainbow">funded venture</span>
        </>
      }
      subtitle="Scroll through all five stages."
      steps={STEPS}
    />
  );
}
