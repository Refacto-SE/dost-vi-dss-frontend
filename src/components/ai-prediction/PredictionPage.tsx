"use client";

import { PredictionPageHeader } from "./prediction-header";
import { ProjectSelector } from "./selector-card";
import { ButtonsGroup } from "./buttons-group";
export function PredictionPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <PredictionPageHeader />
      <ProjectSelector />
      {/* //prediction card
      //contributing factorsAI summary
      //Analysis
      //project evaluator */}
      <ButtonsGroup />
    </div>
  );
}
