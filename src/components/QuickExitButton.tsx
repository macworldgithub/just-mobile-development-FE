'use client';

import React from 'react';
import styles from './QuickExitButton.module.css';

interface QuickExitButtonProps {
  variant?: 'inline' | 'floating';
  className?: string;
}

export function QuickExitButton({ variant = 'inline', className }: QuickExitButtonProps) {
  const handleQuickExit = () => {
    if (typeof window !== 'undefined') {
      window.location.replace('https://www.bom.gov.au');
    }
  };

  return (
    <button
      type="button"
      onClick={handleQuickExit}
      className={`${styles.btn} ${variant === 'floating' ? styles.floating : styles.inline} ${className || ''}`}
      aria-label="Quick exit — immediately leave this website and open the Bureau of Meteorology"
    >
      <span className={styles.dot} aria-hidden="true" />
      <span>Quick Exit</span>
    </button>
  );
}

