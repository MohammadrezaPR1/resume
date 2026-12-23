import { useRef, useMemo } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * Clean minimal shoe-sole SVG icon (left or right foot), kept small and refined.
 */
const ShoePrint = ({ isLeft, className = '' }) => (
  <svg
    viewBox="0 0 24 44"
    fill="currentColor"
    className={className}
    style={{ transform: isLeft ? 'scaleX(1)' : 'scaleX(-1)' }}
  >
    <path d="M12.5 2C8.2 2 5 5.8 5 11.2c0 3.8 1.3 7.3 2.1 10.6.4 1.7 1.7 2.7 3.4 2.7h4.2c1.8 0 3.1-1.1 3.4-2.8.6-3.2 1.4-6.4 1.4-9.8C19.5 5.9 16.6 2 12.5 2z" />
    <path d="M7.5 28.5c-.3 0-.5.2-.5.5v4.2c0 4.5 2.4 8.3 5.5 8.3s5.5-3.8 5.5-8.3V29c0-.3-.2-.5-.5-.5h-10z" />
  </svg>
);

const InterludeStep = ({ step, progress }) => {
  const { threshold, x, y, angle, isLeft } = step;

  const opacity = useTransform(
    progress,
    [Math.max(0, threshold - 0.1), threshold, Math.min(1, threshold + 0.25)],
    [0, 1, 0.35]
  );

  const scale = useTransform(
    progress,
    [Math.max(0, threshold - 0.1), threshold],
    [0.7, 1]
  );

  return (
    <motion.div
      style={{
        left: `${x}%`,
        top: `${y}%`,
        opacity,
        scale,
        rotate: angle,
      }}
      className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
    >
      <ShoePrint
        isLeft={isLeft}
        className="w-2.5 h-4 sm:w-3 sm:h-5 text-accent"
      />
    </motion.div>
  );
};

/**
 * A dedicated road corridor rendered ONLY between two sections.
 * Shows a matte asphalt road with dashed lane markings and small alternating
 * shoe prints walking along the road from `startX%` to `endX%` on scroll.
 */
export const RoadBridge = ({ startX = 86, endX = 72, stepCount = 6 }) => {
  const bridgeRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: bridgeRef,
    offset: ['start 90%', 'end 30%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  // SVG coordinates (viewBox 0 0 1000 240)
  const sx = startX * 10;
  const ex = endX * 10;
  const roadPathD = `M ${sx} 0 C ${sx} 90, ${ex} 150, ${ex} 240`;

  // Compute points along the cubic Bezier so footsteps stay centered on the road
  const steps = useMemo(() => {
    const list = [];
    for (let i = 0; i < stepCount; i++) {
      const t = 0.1 + (i / (stepCount - 1)) * 0.8;
      const mt = 1 - t;

      // Cubic Bezier: P0=(startX, 0), P1=(startX, 37.5), P2=(endX, 62.5), P3=(endX, 100)
      const x =
        mt * mt * mt * startX +
        3 * mt * mt * t * startX +
        3 * mt * t * t * endX +
        t * t * t * endX;

      const y =
        3 * mt * mt * t * 37.5 +
        3 * mt * t * t * 62.5 +
        t * t * t * 100;

      // Tangent derivative for rotation angle
      const dx =
        3 * mt * mt * (startX - startX) +
        6 * mt * t * (endX - startX) +
        3 * t * t * (endX - endX);
      const dy =
        3 * mt * mt * 37.5 +
        6 * mt * t * (62.5 - 37.5) +
        3 * t * t * (100 - 62.5);

      const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;

      const isLeft = i % 2 === 0;
      const lateralOffset = isLeft ? -0.9 : 0.9;

      list.push({
        id: i,
        threshold: 0.08 + (i / (stepCount - 1)) * 0.78,
        x: x + lateralOffset,
        y,
        angle: angleDeg,
        isLeft,
      });
    }
    return list;
  }, [startX, endX, stepCount]);

  return (
    <div
      ref={bridgeRef}
      aria-hidden="true"
      className="relative h-48 sm:h-60 max-w-6xl mx-auto px-6 my-4 overflow-hidden select-none pointer-events-none"
    >
      {/* Matte Road SVG */}
      <svg
        viewBox="0 0 1000 240"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        {/* Road outer border / shoulder */}
        <path
          d={roadPathD}
          fill="none"
          stroke="#d6d2c9"
          strokeWidth="36"
          strokeLinecap="butt"
        />
        {/* Road matte surface */}
        <path
          d={roadPathD}
          fill="none"
          stroke="#e7e4dc"
          strokeWidth="32"
          strokeLinecap="butt"
        />
        {/* Center dashed lane line */}
        <path
          d={roadPathD}
          fill="none"
          stroke="#b8b3a8"
          strokeWidth="2"
          strokeDasharray="10 10"
        />
        {/* Subtle traveled road progress */}
        <motion.path
          d={roadPathD}
          fill="none"
          stroke="#4a6b8a"
          strokeWidth="2"
          strokeOpacity="0.55"
          style={{ pathLength: smoothProgress }}
        />
      </svg>

      {/* Small alternating shoe prints walking along the road */}
      {steps.map((step) => (
        <InterludeStep key={step.id} step={step} progress={smoothProgress} />
      ))}
    </div>
  );
};

/**
 * Outer container for the post-Hero sections.
 */
export const RoadJourney = ({ children }) => {
  return <div className="pb-12">{children}</div>;
};

/**
 * Clean section wrapper with generous top/bottom spacing.
 */
export const RoadMilestone = ({ id, children }) => {
  return (
    <section id={id} className="max-w-6xl mx-auto px-6 py-14 md:py-20">
      {children}
    </section>
  );
};
