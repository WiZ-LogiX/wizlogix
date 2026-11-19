"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import type { Dictionary } from "@/dictionaries/en";
import type { Locale } from "@/lib/i18n";

/* --- Wing-node geometry (viewBox 0 0 400 400, centre 200) --- */
/* Coordinates are rounded so SSR/client strings match exactly. */
const r3 = (v: number) => Math.round(v * 1000) / 1000;
const C = 200;

/** Bronze-gold accent pair — nodes are #C59B6D, hover state brightens. */
const NODE = "#C59B6D";
const NODE_HOT = "#D4B483";

/** Three nodes per wing, sitting over the left and right wing tips. */
const LEFT_NODES = [
  { x: 72, y: 130, label: 0 },
  { x: 40, y: 180, label: 1 },
  { x: 76, y: 230, label: 2 },
];

const RIGHT_NODES = [
  { x: 328, y: 130, label: 3 },
  { x: 360, y: 180, label: 4 },
  { x: 324, y: 230, label: 5 },
];

type WingNode = {
  x: number;
  y: number;
  /** index into `dict.wolf.nodes` */
  label: number;
  wing: "left" | "right";
};

const NODES: WingNode[] = [
  ...LEFT_NODES.map((n) => ({
    ...n,
    x: r3(n.x),
    y: r3(n.y),
    wing: "left" as const,
  })),
  ...RIGHT_NODES.map((n) => ({
    ...n,
    x: r3(n.x),
    y: r3(n.y),
    wing: "right" as const,
  })),
];

/** Thin connecting lines that trace each wing. */
const LINKS: [number, number][] = [
  [0, 1],
  [1, 2],
  [3, 4],
  [4, 5],
];

/** Label chip metrics. Latin labels are mono (JetBrains); Arabic uses the
 *  RTL typeface and drops letter-spacing, which would break its cursive joins. */
const CHAR_W = { latin: 5.8, rtl: 5.2 } as const;
const LABEL_H = 15;
const LABEL_OFFSET = 13;
const VIEWBOX = 400;

type WolfMarkProps = {
  locale: Locale;
  dict: Dictionary;
};

/**
 * The signature hero moment:
 *  - the full winged wolf from the brand PNG, with subtle pointer tilt
 *  - six interactive bronze nodes over the left and right wing tips,
 *    joined by thin connecting lines that trace each wing
 *  - hover / tap / focus brightens a wing and reveals its label
 *    (labels come from the dictionary, so Arabic renders correctly)
 */
export function WolfMark({ locale, dict }: WolfMarkProps) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);

  const rtl = locale === "ar";
  const labels = dict.wolf.nodes;
  const charW = rtl ? CHAR_W.rtl : CHAR_W.latin;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 55, damping: 20, mass: 0.6 });
  const y = useSpring(rawY, { stiffness: 55, damping: 20, mass: 0.6 });

  const rotateY = useTransform(x, (v) => v * 6);
  const rotateX = useTransform(y, (v) => v * -4);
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

  /** Which wing (if any) is currently lit. */
  const activeWing: WingNode["wing"] | null =
    active === null ? null : NODES[active].wing;

  /** Chip width + clamped position so labels never clip the viewBox. */
  const chipFor = (text: string) => {
    const width = r3(text.length * charW + 12);
    return { width, min: 2, max: VIEWBOX - width - 2 };
  };

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem] [perspective:1200px]">
      {/* ambient glow + dot field */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-full opacity-70"
        style={{
          background:
            "radial-gradient(circle at 50% 46%, rgba(197,155,109,0.08) 0%, transparent 58%)",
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
        {/* --- the full winged wolf --- */}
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
            className="w-[88%]"
          >
            <Image
              src="/brand/wolf-logo-transparent.png"
              alt="Wiz Logix — winged wolf emblem"
              width={464}
              height={503}
              priority
              className="h-auto w-full drop-shadow-[0_0_60px_rgba(197,155,109,0.14)]"
            />
          </motion.div>
        </motion.div>

        {/* --- interactive wing nodes --- */}
        <svg
          viewBox="0 0 400 400"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          role="group"
          aria-label={dict.wolf.groupLabel}
        >
          {/* slow orbit ring */}
          <circle
            cx={C}
            cy={C}
            r={134}
            stroke="var(--color-graphite)"
            strokeWidth="1"
            strokeDasharray="2 12"
            className="svg-center animate-orbit-slow"
          />

          {/* thin connecting lines — one pair per wing */}
          {LINKS.map(([from, to]) => {
            const a = NODES[from];
            const b = NODES[to];
            const hot = activeWing === a.wing && activeWing === b.wing;
            return (
              <motion.path
                key={`link-${from}-${to}`}
                d={`M ${a.x} ${a.y} L ${b.x} ${b.y}`}
                style={{
                  stroke: hot ? NODE_HOT : NODE,
                  strokeOpacity: hot ? 0.95 : 0.32,
                  strokeWidth: hot ? 1.4 : 1,
                }}
                variants={edgeVariants}
                className="transition-[stroke,stroke-opacity,stroke-width] duration-300"
              />
            );
          })}

          {/* the six nodes */}
          {NODES.map((node, i) => {
            const hot = active === i;
            const text = labels[node.label];
            const chip = chipFor(text);
            const chipX = r3(
              Math.min(chip.max, Math.max(node.x - chip.width / 2, chip.min)),
            );
            return (
              <motion.g
                key={`node-${i}`}
                variants={nodeVariants}
                className="pointer-events-auto cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={text}
                aria-pressed={hot}
                onPointerEnter={() => setActive(i)}
                onPointerLeave={() =>
                  setActive((cur) => (cur === i ? null : cur))
                }
                onClick={() => setActive((cur) => (cur === i ? null : i))}
                onFocus={() => setActive(i)}
                onBlur={() => setActive((cur) => (cur === i ? null : cur))}
              >
                {/* halo */}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="12"
                  style={{
                    fill: hot ? NODE_HOT : NODE,
                    fillOpacity: hot ? 0.14 : 0.08,
                    stroke: hot ? NODE_HOT : NODE,
                    strokeOpacity: hot ? 0.8 : 0.35,
                    strokeWidth: 1,
                  }}
                  className="transition-[fill,fill-opacity,stroke,stroke-opacity] duration-300"
                />
                {/* core */}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={hot ? 4.5 : 3.5}
                  style={{ fill: hot ? NODE_HOT : NODE }}
                  className="transition-all duration-300"
                />

                {/* label chip — shown on hover / tap / focus */}
                {hot && (
                  <g>
                    <rect
                      x={chipX}
                      y={r3(node.y + LABEL_OFFSET)}
                      width={chip.width}
                      height={LABEL_H}
                      fill="var(--color-void)"
                      fillOpacity="0.82"
                      stroke={NODE_HOT}
                      strokeOpacity="0.35"
                      strokeWidth="1"
                    />
                    <text
                      x={r3(chipX + chip.width / 2)}
                      y={r3(node.y + LABEL_OFFSET + 10.5)}
                      fill={NODE_HOT}
                      fontSize="8.5"
                      letterSpacing={rtl ? 0 : 0.5}
                      textAnchor="middle"
                      className={rtl ? "font-sans" : "font-mono uppercase"}
                    >
                      {text}
                    </text>
                  </g>
                )}
              </motion.g>
            );
          })}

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
        </svg>

        {/* scanline */}
        {!reduced && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]"
          >
            <div className="animate-scan h-24 w-full bg-gradient-to-b from-transparent via-bronze/[0.06] to-transparent" />
          </div>
        )}
      </motion.div>
    </div>
  );
}