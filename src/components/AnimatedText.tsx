import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

interface CharacterProps {
  key?: React.Key;
  char: string;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
}

function Character({ char, index, total, scrollYProgress }: CharacterProps) {
  const progressSpan = 0.15; // overlap factor for smooth sequential fade
  const onset = (index / total) * (1 - progressSpan);
  const startRange = onset;
  const endRange = onset + progressSpan;

  const charOpacity = useTransform(
    scrollYProgress,
    [startRange, endRange],
    [0.2, 1.0]
  );

  // Handle space character specifically to avoid collapsing
  const displayChar = char === ' ' ? '\u00A0' : char;

  return (
    <span className="relative inline-block">
      {/* Invisible placeholder to preserve original text layout and layout wrapping */}
      <span className="opacity-0 select-none pointer-events-none">
        {displayChar}
      </span>
      {/* Absolutely positioned animated character */}
      <motion.span
        style={{ opacity: charOpacity }}
        className="absolute left-0 top-0 select-none"
      >
        {displayChar}
      </motion.span>
    </span>
  );
}

export default function AnimatedText({ text, className = '', style }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);

  // Set up useScroll on the paragraph element itself
  const { scrollYProgress } = useScroll({
    target: containerRef as any,
    offset: ['start 0.8', 'end 0.2']
  });

  const characters = text.split('');

  return (
    <p
      ref={containerRef}
      className={`text-center leading-relaxed select-none ${className}`}
      style={style}
    >
      {characters.map((char, i) => (
        <Character
          key={`${char}-${i}`}
          char={char}
          index={i}
          total={characters.length}
          scrollYProgress={scrollYProgress}
        />
      ))}
    </p>
  );
}
