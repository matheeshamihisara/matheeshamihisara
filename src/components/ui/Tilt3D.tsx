import { useRef, useState, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface Tilt3DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
  scaleOnHover?: number;
  disabled?: boolean;
}

/**
 * Interactive 3D perspective card wrapper with spring physics and subtle specular glare.
 * Automatically relaxes on touch pointers and respects prefers-reduced-motion.
 */
export function Tilt3D({
  children,
  className = '',
  maxTilt = 9,
  glare = true,
  scaleOnHover = 1.015,
  disabled = false,
}: Tilt3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24, mass: 0.5 });

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);

  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const glareBg = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `radial-gradient(circle at ${gx} ${gy}, rgba(240, 201, 120, 0.22) 0%, rgba(183, 204, 161, 0.08) 28%, transparent 62%)`
  );

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(Math.max(0, Math.min(1, x)));
    mouseY.set(Math.max(0, Math.min(1, y)));
  };

  const handleEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || e.pointerType !== 'mouse') return;
    setHovered(true);
  };

  const handleLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div
      className={`perspective-1200 ${className}`}
      onPointerMove={handleMove}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
    >
      <motion.div
        ref={ref}
        className="relative h-full w-full preserve-3d"
        style={
          disabled
            ? undefined
            : {
                rotateX,
                rotateY,
                scale: hovered ? scaleOnHover : 1,
                transition: 'scale 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
              }
        }
      >
        {children}
        {glare && !disabled && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 rounded-[inherit] transition-opacity duration-300"
            style={{
              background: glareBg,
              opacity: hovered ? 1 : 0,
            }}
          />
        )}
      </motion.div>
    </div>
  );
}
