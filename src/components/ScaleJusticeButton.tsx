import React from 'react';
import { Scale } from 'lucide-react';

export interface ScaleJusticeButtonProps {
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
  ariaLabel?: string;
  title?: string;
  className?: string;
  showBadge?: boolean;
}

/**
 * Interactive Scale of Justice squircle button matching the design guidelines:
 * - Container: Dark squircle / rounded square background (border-radius: 12px-16px)
 * - Subtle thin outer border / highlight ring
 * - Centered white vector Scale of Justice icon
 * - Smooth hover brightness, border highlight & scale transitions
 * - Full accessibility with aria-label and keyboard navigation
 */
export const ScaleJusticeButton: React.FC<ScaleJusticeButtonProps> = ({
  onClick,
  size = 'md',
  ariaLabel = 'Legal assistant menu - View legal info, reset view, and toggle modes',
  title = 'Themis Legal Intelligence - Click to open Legal Assistant & Disclaimer menu',
  className = '',
  showBadge = false
}) => {
  // Dimension tokens based on size prop
  const sizeStyles = {
    sm: {
      button: 'w-8 h-8 rounded-[12px]',
      icon: 'w-4 h-4',
      strokeWidth: 2.2
    },
    md: {
      button: 'w-10 h-10 rounded-[14px]',
      icon: 'w-5 h-5',
      strokeWidth: 2.2
    },
    lg: {
      button: 'w-12 h-12 rounded-[16px]',
      icon: 'w-6 h-6',
      strokeWidth: 2.4
    }
  }[size];

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      title={title}
      className={`
        relative group cursor-pointer inline-flex items-center justify-center shrink-0
        bg-[#1e1e1e] hover:bg-[#282828] active:bg-[#141414]
        border border-[#383838] hover:border-[#666666] active:border-[#444444]
        ring-1 ring-white/5 hover:ring-white/15
        shadow-[0_2px_8px_rgba(0,0,0,0.25)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.35),0_0_12px_rgba(255,255,255,0.1)]
        transform transition-all duration-200 ease-out
        hover:scale-[1.05] active:scale-[0.95]
        focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white
        scale-justice-squircle
        ${sizeStyles.button}
        ${className}
      `}
      style={{
        // Fallback explicit styles for cross-browser consistency
        cursor: 'pointer'
      }}
    >
      {/* Subtle inner highlight gradient overlay */}
      <span
        className="absolute inset-0 rounded-[inherit] pointer-events-none opacity-40 group-hover:opacity-70 transition-opacity duration-200"
        style={{
          background: 'radial-gradient(circle at 50% 20%, rgba(255,255,255,0.12), transparent 70%)'
        }}
      />

      {/* Balanced Scale of Justice Vector Icon */}
      <Scale
        className={`${sizeStyles.icon} text-white stroke-white transition-transform duration-200 group-hover:scale-105 relative z-10`}
        strokeWidth={sizeStyles.strokeWidth}
      />

      {/* Optional subtle active indicator pip */}
      {showBadge && (
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white ring-1 ring-black/20" />
      )}
    </button>
  );
};
