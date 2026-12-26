import React from 'react';

interface BrandLogoProps {
  /** 'dark' renders dark green/gold on light backgrounds; 'light' renders white/gold on dark backgrounds */
  variant?: 'dark' | 'light';
  /** Compact mode for navbar height; 'full' for hero/footer/splash lockups */
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Displays the user's official MAANSEE PROPERTIES logo mark & wordmark.
 * Uses pre-processed transparent anti-aliased assets generated from the uploaded logo:
 *  - /logo-transparent.png (light surfaces)
 *  - /logo-light.png (dark surfaces)
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'md',
  className = '',
}) => {
  const heightClass =
    size === 'sm' ? 'h-10 sm:h-11' : size === 'lg' ? 'h-16 sm:h-20' : 'h-12';

  const src = variant === 'light' ? '/logo-light.png' : '/logo-transparent.png';

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <img
        src={src}
        alt="MAANSEE PROPERTIES Logo"
        className={`${heightClass} w-auto object-contain transition-opacity duration-200`}
        draggable={false}
      />
    </span>
  );
};
