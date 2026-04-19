/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";
import { cn } from "../../lib/utils";
import React, { ReactNode } from "react";

interface AuroraBackgroundProps {
  className?: string;
  children: ReactNode;
  showRadialGradient?: boolean;
  [key: string]: any;
}

export const AuroraBackground = (props: AuroraBackgroundProps) => {
  const { className, children, showRadialGradient = true, ...otherProps } = props;
  return (
    <div
      className={cn(
        "relative flex flex-col min-h-screen items-center justify-center bg-cream text-ink transition-bg",
        className
      )}
      {...otherProps}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div
          className={cn(
            `
          [--white-gradient:repeating-linear-gradient(100deg,var(--color-cream)_0%,var(--color-cream)_7%,transparent_10%,transparent_12%,var(--color-cream)_16%)]
          [--dark-gradient:repeating-linear-gradient(100deg,var(--color-ink)_0%,var(--color-ink)_7%,transparent_10%,transparent_12%,var(--color-ink)_16%)]
          [--aurora:repeating-linear-gradient(100deg,#B76E79_10%,#F8D7DA_15%,#C9A227_20%,#F8D7DA_25%,#B76E79_30%)]
          [background-image:var(--white-gradient),var(--aurora)]
          [background-size:300%,_200%]
          [background-position:50%_50%,50%_50%]
          filter blur-[10px] opacity-30
          after:content-[""] after:absolute after:inset-0 after:[background-image:var(--white-gradient),var(--aurora)] 
          after:[background-size:200%,_100%] 
          after:animate-aurora after:[background-attachment:fixed] after:mix-blend-multiply
          pointer-events-none
          absolute -inset-[10px] will-change-transform`,

            showRadialGradient &&
              `[mask-image:radial-gradient(ellipse_at_100%_0%,black_10%,transparent_70%)]`
          )}
        ></div>
      </div>
      {children}
    </div>
  );
};
