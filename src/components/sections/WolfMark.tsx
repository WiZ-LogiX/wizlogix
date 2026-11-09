"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect } from "react";

/* --- Constellation geometry (viewBox 0 0 400 400, center 200) --- */
/* Coordinates are rounded so SSR/client strings match exactly. */
const r3 = (v: number) => Math.round(v * 1000) / 1000;
const C = 200;
const R_HEX = 184;
const R_SAT = 148;

const point = (angleDeg: number, r: number) => {
  const a = (angleDeg * Math.PI) / 180;
  return [r3(C + r * Math.cos(a)), r3(C + r * Math.sin(a))] as const;
};

const HEX = [-90, -30, 30, 90, 150, 210].map((a) => point(a, R_HEX));
const SATS = [0, 60, 120, 180, 240, 300].map((a) => point(a, R_SAT));

const edgePath = (from: readonly number[], to: readonly number[]) =>
  `M ${from[0]} ${from[1]} L ${to[0]} ${to[1]}`;

/**
 * The signature hero moment:
 *  - the Wizlogix wolf (rebuilt as transparent SVG-ready art)
 *  - a hand-drawn outer node constellation that draws itself in
 *  - staggered node pulses, slow orbit ring, scanning line
 *  - pointer parallax tilt (disabled for reduced-motion users)
 */
export function WolfMark() {
  const reduced = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 55, damping: 20, mass: 0.6 });
  const y = useSpring(rawY, { stiffness: 55, damping: 20, mass: 0.6 });

  const rotateY = useTransform(x, (v) => v * 6);
  const rotateX = useTransform(y, (v) => v * -4);
  const ringX = useTransform(x, (v) => v * -16);
  const ringY = useTransform(y, (v) => v * -16);
  const wolfX = useTransform(x, (v) => v * 22);
  const wolfY = useTransform(y, (v) => v * 18);

  useEffect(() => {
    if (reduced) return;
    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX / window.innerWidth - 0.5);
      rawY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [rawX, rawY, reduced]);

  const enter = reduced
    ? {}
    : { initial: "hidden" as const, animate: "show" as const };

  const variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.2 } },
  };

  const edgeVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    show: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { duration: 1.2, ease: [0.22, 1, 0.36, 1] as const },
        opacity: { duration: 0.4 },
      },
    },
  };

  const nodeVariants = {
    hidden: { scale: 0, opacity: 0 },
    show: {
      scale: 1,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 300, damping: 18 },
    },
  };

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem] [perspective:1200px]">
      {/* ambient glow + dot field */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-full opacity-70"
        style={{
          background:
            "radial-gradient(circle at 50% 46%, rgba(198,202,209,0.07) 0%, transparent 58%)",
        }}
      />
      <div
        aria-hidden
        className="dot-grid pointer-events-none absolute inset-[8%] rounded-full opacity-40"
        style={{
          maskImage: "radial-gradient(circle, black 30%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(circle, black 30%, transparent 72%)",
        }}
      />

      <motion.div
        className="relative h-full w-full"
        style={
          reduced
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        {...enter}
        variants={variants}
      >
        {/* --- outer hand-drawn constellation --- */}
        <motion.svg
          viewBox="0 0 400 400"
          fill="none"
          className="absolute inset-0 h-full w-full"
          style={reduced ? undefined : { x: ringX, y: ringY }}
          aria-hidden
        >
          {/* slow orbit ring */}
          <circle
            cx={C}
            cy={C}
            r={R_SAT - 14}
            stroke="var(--color-graphite)"
            strokeWidth="1"
            strokeDasharray="2 12"
            className="svg-center animate-orbit-slow"
          />

          {/* hexagon edges — draw themselves in */}
          {HEX.map((p, i) => (
            <motion.path
              key={`edge-${i}`}
              d={edgePath(p, HEX[(i + 1) % 6])}
              stroke={i % 2 === 0 ? "var(--color-graphite-2)" : "var(--color-silver-2)"}
              strokeWidth="1.25"
              variants={edgeVariants}
            />
          ))}

          {/* radial spokes to satellites */}
          {SATS.map((p, i) => {
            const dx = p[0] - C;
            const dy = p[1] - C;
            const len = Math.hypot(dx, dy);
            const ux = dx / len;
            const uy = dy / len;
            return (
              <motion.line
                key={`spoke-${i}`}
                x1={p[0] - ux * 26}
                y1={p[1] - uy * 26}
                x2={p[0] - ux * 6}
                y2={p[1] - uy * 6}
                stroke="var(--color-graphite-2)"
                strokeWidth="1"
                strokeDasharray="3 5"
                variants={edgeVariants}
              />
            );
          })}

          {/* hexagon vertices — spring in, then pulse */}
          {HEX.map((p, i) => (
            <motion.g key={`node-${i}`} variants={nodeVariants}>
              <circle
                cx={p[0]}
                cy={p[1]}
                r="9"
                fill="var(--color-silver)"
                opacity="0.12"
                className="svg-center animate-pulse-node"
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
              />
              <circle
                cx={p[0]}
                cy={p[1]}
                r="3.5"
                fill="var(--color-white)"
                className="svg-center animate-pulse-node"
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
              />
            </motion.g>
          ))}

          {/* satellites */}
          {SATS.map((p, i) => (
            <motion.g key={`sat-${i}`} variants={nodeVariants}>
              <circle
                cx={p[0]}
                cy={p[1]}
                r="2.5"
                fill="var(--color-silver-2)"
                className="svg-center animate-pulse-node"
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
              />
            </motion.g>
          ))}

          {/* corner brackets */}
          {[
            "M 8 40 L 8 8 L 40 8",
            "M 360 8 L 392 8 L 392 40",
            "M 392 360 L 392 392 L 360 392",
            "M 40 392 L 8 392 L 8 360",
          ].map((d, i) => (
            <motion.path
              key={`bracket-${i}`}
              d={d}
              stroke="var(--color-silver-2)"
              strokeWidth="1.5"
              opacity="0.7"
              variants={edgeVariants}
            />
          ))}
        </motion.svg>

        {/* --- the wolf --- */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={reduced ? undefined : { opacity: 0, scale: 0.94 }}
          animate={reduced ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          style={reduced ? undefined : { x: wolfX, y: wolfY }}
        >
          <motion.div
            animate={reduced ? undefined : { y: [0, -9, 0] }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-[86%]"
          >
            <Image
              src="/brand/wolf-logo-transparent.png"
              alt="Wizlogix — geometric wolf emblem"
              width={1920}
              height={1080}
              priority
              className="h-auto w-full drop-shadow-[0_0_60px_rgba(198,202,209,0.12)]"
            />
          </motion.div>
        </motion.div>

        {/* scanline */}
        {!reduced && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]"
          >
            <div className="animate-scan h-24 w-full bg-gradient-to-b from-transparent via-silver/[0.05] to-transparent" />
          </div>
        )}
      </motion.div>
    </div>
  );
}
