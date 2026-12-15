'use client';

import React, { useEffect, useRef, forwardRef } from 'react';
import { useGsapAnimation } from '../../animation/AnimationGsap';
import styles from './Stack.module.css';

type StackProps = React.PropsWithChildren<{
  className?: string; direction?: string; align?: string; opacity?: number | string;
  margin?: string; overflow?: boolean | React.CSSProperties['overflowY']; justify?: string; zIndex?: number | string;
  height?: string; width?: string; spacing?: string; position?: string; right?: string;
  left?: string; top?: string; bottom?: string; padding?: string; radius?: string;
  animate?: boolean; animationType?: string; separator?: boolean; flexWrap?: string;
}>;

const Stack = forwardRef<HTMLDivElement, StackProps>(({
  className, 
  direction, 
  align, 
  opacity, 
  margin, 
  overflow, 
  justify, 
  zIndex, 
  height, 
  children, 
  width, 
  spacing, 
  position, 
  right, 
  left, 
  top, 
  bottom, 
  padding, 
  radius, 
  animate, 
  animationType, 
  separator, 
  flexWrap,
}, ref) => {
  const internalRef = useRef<HTMLDivElement>(null);
  useGsapAnimation();

  useEffect(() => {
    const animate = async () => {
      while (!window.gsapAnimations) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }

      if (animationType && internalRef.current) {
        const animateFunction = window.gsapAnimations?.[animationType];
        if (animateFunction) animateFunction(internalRef.current);
      }
    };

    animate();
  }, [animationType]);

  const getPosition = () => {
    if (position === "fixed") return "fixed";
    if (position === "absolute") return "absolute";
    if (position === "sticky") return "sticky";
    if (position === "relative") return "relative";
    return "";
  };

  return (
    <div
      className={`
        ${styles.stack} 
        ${separator ? styles.separator : ''}
        ${className || ''}`
      }
      style={{
        position: (getPosition() || undefined) as React.CSSProperties['position'],
        right: right || "",
        overflowY: (typeof overflow === 'boolean' ? (overflow ? 'visible' : undefined) : overflow) as React.CSSProperties['overflowY'],
        left: left || "",
        zIndex: zIndex || "",
        top: top || "",
        margin: margin || "",
        bottom: bottom || "",
        gap: spacing || "10px",
        width: width || "fit-content",
        height: height || "",
        padding: padding || "",
        flexWrap: (flexWrap || undefined) as React.CSSProperties['flexWrap'],
        borderRadius: radius || "",
        flexDirection: direction === "column" ? "column" : "row",
        alignItems: align === "center" ? "center" : "",
        justifyContent: justify || "start",
        opacity: opacity || ""
      }}
      ref={ref || internalRef}
    >
      {children}
    </div>
  );
});

export default Stack;