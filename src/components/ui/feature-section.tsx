"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export interface Feature {
  step: string;
  title?: string;
  content: string;
  image: string;
}

export interface FeatureStepsProps {
  features: Feature[];
  className?: string;
  title?: string;
  autoPlayInterval?: number;
}

export function FeatureSteps({
  features,
  className,
  title,
  autoPlayInterval = 4000,
}: FeatureStepsProps) {
  const [currentFeature, setCurrentFeature] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (features.length === 0) return;
    const timer = setInterval(() => {
      if (progress < 100) {
        setProgress((prev) => prev + 100 / (autoPlayInterval / 100));
      } else {
        setCurrentFeature((prev) => (prev + 1) % features.length);
        setProgress(0);
      }
    }, 100);

    return () => clearInterval(timer);
  }, [progress, features.length, autoPlayInterval]);

  return (
    <div className={`feature-steps-root ${className || ""}`}>
      {title && <h2 className="feature-steps-title">{title}</h2>}

      <div className="feature-steps-grid">
        <div className="feature-steps-list">
          {features.map((feature, index) => {
            const isActive = index === currentFeature;
            const isCompleted = index <= currentFeature;
            return (
              <motion.button
                key={feature.step}
                type="button"
                className={`feature-step-row ${isActive ? "is-active" : ""}`}
                initial={{ opacity: 0.35 }}
                animate={{ opacity: isActive ? 1 : 0.45 }}
                transition={{ duration: 0.4 }}
                onClick={() => {
                  setCurrentFeature(index);
                  setProgress(0);
                }}
              >
                <span
                  className={`feature-step-badge ${isActive ? "is-active" : isCompleted ? "is-done" : ""}`}
                >
                  {isCompleted ? "✓" : index + 1}
                </span>

                <div className="feature-step-copy">
                  <h3>{feature.title || feature.step}</h3>
                  <p>{feature.content}</p>
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="feature-steps-media">
          <AnimatePresence mode="wait">
            {features.map(
              (feature, index) =>
                index === currentFeature && (
                  <motion.div
                    key={feature.step}
                    className="feature-steps-frame"
                    initial={{ y: 80, opacity: 0, rotateX: -18 }}
                    animate={{ y: 0, opacity: 1, rotateX: 0 }}
                    exit={{ y: -80, opacity: 0, rotateX: 18 }}
                    transition={{ duration: 0.45, ease: "easeInOut" }}
                  >
                    <Image
                      src={feature.image}
                      alt={feature.title || feature.step}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="feature-steps-img"
                    />
                    <div className="feature-steps-gradient" />
                  </motion.div>
                )
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
