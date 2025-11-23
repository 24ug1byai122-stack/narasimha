import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Card = ({ children, className }) => {
  return (
    <div className={twMerge(clsx(
      // LIGHT MODE: bg-white, text-gray-900, light border
      // DARK MODE: bg-card, text-white, dark border
      "bg-white dark:bg-card/60 backdrop-blur-lg border border-gray-200 dark:border-white/10 rounded-2xl p-6 shadow-xl text-gray-900 dark:text-white transition-colors duration-300", 
      className
    ))}>
      {children}
    </div>
  );
};