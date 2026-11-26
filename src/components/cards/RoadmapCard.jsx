import React from 'react';
import Card from '../ui/Card';
import ProgressBar from '../ui/ProgressBar';
import StepNode from '../ui/StepNode';
import { roadmapData } from '../../data/home';

export default function RoadmapCard({ className = '' }) {
  const steps = roadmapData.steps;

  return (
    <Card
      elevation="card"
      rounded="3xl"
      padding="p-4"
      className={`border border-[#EFEBF9] bg-white ${className}`}
    >
      {/* 4-Step Tracker Row with connecting lines */}
      <div className="relative flex items-center justify-between w-full pt-1 pb-2">
        {/* Continuous horizontal connecting track line behind circles */}
        <div className="absolute top-[22px] left-6 right-6 h-[2px] bg-[#E8E4F8] z-0" />

        {/* Completed segment highlight (between Step 1 and Step 2) */}
        <div className="absolute top-[22px] left-6 w-1/3 h-[2px] bg-[#6D5BFF] z-0" />

        {steps.map((step, idx) => (
          <div key={step.id} className="relative z-10">
            <StepNode
              title={step.title}
              status={step.status}
              stepNumber={idx + 1}
            />
          </div>
        ))}
      </div>

      {/* Progress Meta: Step 2 of 4 & 50% */}
      <div className="mt-3 pt-2 border-t border-[#F3F0FC]">
        <div className="flex items-center justify-between text-[11px] font-semibold text-[#7C7A99] mb-1.5">
          <span>Step 2 of 4</span>
          <span className="text-[#6D5BFF] font-bold">50%</span>
        </div>

        {/* Thin progress bar */}
        <ProgressBar
          percentage={50}
          height="h-1.5"
          trackColor="bg-[#EDEAF8]"
          barGradient="bg-gradient-to-r from-[#6D5BFF] to-[#8B7BFF]"
        />

        {/* Current status line */}
        <p className="text-[11px] text-[#7C7A99] font-medium leading-relaxed mt-2.5">
          {roadmapData.currentStatusNote}
        </p>
      </div>
    </Card>
  );
}
