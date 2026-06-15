import React from 'react';
import { motion } from 'motion/react';

interface LiveProjectButtonProps {
  label: string;
  onClick?: () => void;
  className?: string;
  id?: string;
}

export default function LiveProjectButton({
  label,
  onClick,
  className = '',
  id
}: LiveProjectButtonProps) {
  return (
    <motion.button
      id={id || 'live-project-button'}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      className={`rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest cursor-pointer px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base hover:bg-[#D7E2EA]/10 transition-all duration-200 ${className}`}
    >
      {label}
    </motion.button>
  );
}
