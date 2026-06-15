import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ProjectItem } from '../types';
import LiveProjectButton from './LiveProjectButton';

interface StickyProjectCardProps {
  key?: React.Key;
  project: ProjectItem;
  index: number;
  totalCards: number;
  liveProjectLabel: string;
}

export default function StickyProjectCard({
  project,
  index,
  totalCards,
  liveProjectLabel
}: StickyProjectCardProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  // Track the scroll of the full card section to scale the card down as we scroll past it
  const { scrollYProgress } = useScroll({
    target: trackRef as any,
    offset: ['start start', 'end start']
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  // Apply scale animation smoothly as the track proceeds out
  const scale = useTransform(scrollYProgress, [0, 0.8], [1, targetScale]);

  // Offset each card top sticky position so they stack beautifully
  // index * 28px as requested
  const stickyTop = `calc(6rem + ${index * 28}px)`; // ~24px for header spacing on small screens

  return (
    <div
      ref={trackRef}
      className="relative h-[80vh] sm:h-[85vh] md:h-[90vh] w-full"
    >
      <motion.div
        style={{
          scale,
          top: stickyTop,
          zIndex: index + 10
        }}
        className="sticky w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 lg:p-10 shadow-2xl"
      >
        {/* Top row: Number, category label, project name, and a "Live Project" ghost button */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#D7E2EA]/10 pb-6">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
            {/* Number (huge, same style as services) */}
            <div
              className="font-black text-[#D7E2EA] leading-none shrink-0"
              style={{ fontSize: 'clamp(2.5rem, 8vw, 110px)' }}
            >
              {project.number}
            </div>
            
            <div className="flex flex-col">
              <span className="text-[#D7E2EA]/60 uppercase tracking-widest text-xs sm:text-sm font-medium mb-1">
                {project.category}
              </span>
              <h3 className="font-semibold uppercase text-[#D7E2EA] tracking-tight leading-none text-lg sm:text-2xl md:text-3xl">
                {project.name}
              </h3>
            </div>
          </div>
          
          <div className="shrink-0 self-end md:self-auto">
            <LiveProjectButton
              label={liveProjectLabel}
              onClick={() => {
                if (project.projectUrl) {
                  window.open(project.projectUrl, '_blank', 'noopener,noreferrer');
                }
              }}
            />
          </div>
        </div>

        {/* Bottom row: Two-column image grid */}
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 mt-4 sm:mt-6 md:mt-8 w-full select-none">
          {/* Left column (40% width) has 2 stacked images */}
          <div className="w-full md:w-[40%] flex flex-col gap-4 md:gap-6">
            <div className="overflow-hidden rounded-[24px] sm:rounded-[36px] md:rounded-[48px] border border-[#D7E2EA]/10">
              <img
                src={project.col1Image1}
                alt={`${project.name} thumbnail 1`}
                className="w-full object-cover transition-transform duration-700 hover:scale-105"
                style={{ height: 'clamp(110px, 15vw, 210px)' }}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="overflow-hidden rounded-[24px] sm:rounded-[36px] md:rounded-[48px] border border-[#D7E2EA]/10">
              <img
                src={project.col1Image2}
                alt={`${project.name} thumbnail 2`}
                className="w-full object-cover transition-transform duration-700 hover:scale-105"
                style={{ height: 'clamp(140px, 20vw, 300px)' }}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right column (60%) has 1 tall image */}
          <div className="w-full md:w-[60%] flex">
            <div className="w-full overflow-hidden rounded-[24px] sm:rounded-[36px] md:rounded-[48px] border border-[#D7E2EA]/10 flex">
              <img
                src={project.col2Image}
                alt={`${project.name} main showcase`}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                style={{ minHeight: 'clamp(260px, 35vw, 534px)' }}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
