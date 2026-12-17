"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

/* Once per browser session, so a reload or an internal navigation never replays
   it. The layout's inline script reads the same key before first paint. */
const PRELOADER_SESSION_KEY = "wz:preloader:v2";

const MARK_VIEWBOX = "0 0 931 487";

/* The exact brand mark, copied verbatim from the brand file: one path,
   fill-rule evenodd, viewBox tight to the art. The same d also defines the
   clip that bounds the pen; the geometry is never altered. */
const MARK_D =
  "M0.00 72.78 L11.88 93.50 L61.68 183.59 L219.04 240.22 L217.68 241.10 L98.99 241.19 L150.75 315.09 L303.77 353.35 L291.62 334.06 L160.11 300.89 L129.86 257.77 L130.34 256.72 L254.18 256.73 L345.23 382.86 L464.82 486.93 L585.01 382.33 L675.49 256.67 L799.54 256.77 L800.25 257.49 L769.74 300.90 L638.27 334.14 L626.24 352.31 L626.22 353.43 L779.04 315.25 L829.42 243.22 L830.15 241.06 L713.63 241.21 L711.70 240.15 L868.41 183.64 L930.53 71.98 L929.39 71.71 L668.64 159.59 L668.69 241.23 L657.43 255.91 L656.35 255.48 L622.81 162.98 L622.53 88.22 L582.67 0.00 L522.09 75.88 L408.03 75.87 L347.62 0.00 L346.75 0.00 L307.25 87.99 L307.25 163.10 L272.87 256.59 L261.00 240.99 L261.00 160.15 L260.51 159.18 L0.00 71.44 Z M645.50 271.20 L573.88 370.88 L464.78 466.04 L457.75 460.25 L356.20 371.48 L284.24 271.05 L314.75 189.32 L316.01 188.73 L409.27 244.01 L434.60 346.98 L448.62 356.75 L470.18 371.04 L506.16 346.90 L532.72 239.41 L614.50 188.28 L615.71 189.29 Z M320.79 171.24 L328.77 163.18 L330.31 163.03 L433.55 210.07 L454.79 298.44 L470.28 314.91 L485.22 298.15 L506.43 211.40 L600.17 163.09 L602.16 164.18 L610.04 172.88 L602.12 178.62 L519.02 222.21 L498.87 306.13 L475.62 331.00 L470.05 336.51 L441.24 306.68 L420.89 221.24 L325.75 177.12 L321.26 174.63 Z M33.88 100.50 L34.62 100.12 L244.52 170.83 L245.38 171.91 L245.38 231.67 L244.16 231.91 L72.04 170.36 L46.75 125.12 Z M896.98 99.86 L857.48 170.69 L685.64 231.89 L684.50 231.71 L684.50 172.17 L685.11 171.39 L895.84 99.91 Z M343.20 150.39 L407.18 92.00 L522.61 91.84 L587.00 150.83 L496.26 194.48 L440.60 194.64 L426.25 186.12 L343.48 151.42 Z M351.38 30.88 L393.34 83.08 L323.50 146.80 L323.03 145.93 L323.17 91.38 L350.38 31.00 Z M578.60 30.41 L579.71 31.38 L606.58 91.24 L607.17 147.78 L537.20 83.53 L537.37 82.15 Z";

/* The pen centreline: one continuous path running down the middle of every
   stroke in the mark, verbatim from the brand pen file. Stroked at 16 units
   with butt caps, miter joins and miter limit 12 at the mark's own scale, it
   reproduces the logo: 16 units is the mark's own stroke weight. Its length
   is 9243 units, which makes the travelling dash below possible. */
const PEN_D = "M347.5 2.5l0.0 5.0l3.1 3.9l-3.1 1.8l1.2 2.3l-2.6 5.8l4.4 1.1l3.1 -1.6l50.9 63.2l121.0 0.0l50.9 -63.3l3.1 1.7l3.4 -2.1l-1.9 -5.3l2.4 -3.1l-1.9 -2.5l1.9 2.5l-2.4 3.1l1.9 5.3l31.9 71.1l0.4 65.0l-12.9 -2.3l-1.9 -1.7l-3.9 2.1l-3.0 -3.0l1.7 -3.9l-67.1 -61.6l67.1 61.6l-1.7 3.9l2.0 2.0l-3.0 2.0l-1.3 3.5l-95.7 45.5l-24.0 17.0l-4.0 -1.0l-26.0 -18.0l-8.0 -2.0l-12.9 -7.2l-1.3 0.7l-0.8 -1.6l-66.1 -27.7l-0.8 -1.5l-1.3 0.7l-0.7 -1.6l-1.3 0.7l-0.7 -1.7l-1.4 0.8l-3.6 -3.0l-1.4 0.9l-0.6 -1.9l-6.9 -3.1l1.7 -3.5l-1.9 -3.1l68.3 -62.3l-68.3 62.3l1.9 3.1l-1.2 3.7l-5.4 -2.5l-13.9 2.8l0.2 -65.2l29.6 -65.7l-29.6 65.7l-0.2 75.2l-5.1 14.4l10.7 2.6l90.0 48.0l4.3 0.4l22.5 93.1l4.2 1.5l5.0 10.0l11.0 10.0l9.0 3.0l14.0 -2.0l6.0 -4.0l9.0 -9.0l5.0 -11.0l3.4 -0.4l23.2 -93.4l92.9 -51.0l-4.7 -13.1l-0.1 -9.0l0.1 9.0l36.5 101.0l4.7 -2.0l3.0 1.4l12.2 -15.1l6.8 -0.7l2.0 -5.7l-3.7 -1.8l-0.0 -75.2l1.5 -1.6l235.5 -79.6l4.3 -7.2l3.5 0.4l8.0 -6.0l-8.0 6.0l-3.5 -0.4l-4.3 7.2l-10.2 3.5l4.5 7.2l-46.5 81.7l-157.0 56.1l-0.0 3.7l-5.0 7.0l-18.0 0.0l19.0 -1.0l3.0 5.7l112.0 -0.9l4.6 -5.6l5.4 0.7l-5.4 -0.7l-4.6 5.6l-7.0 0.0l-1.0 7.1l1.5 3.1l-34.7 49.5l-137.5 34.9l-0.4 3.5l-8.0 5.0l8.0 -5.0l0.4 -3.5l137.5 -34.9l35.2 -50.2l-2.0 -2.4l2.0 -7.1l-106.0 0.9l-3.0 -5.7l4.0 -6.0l0.0 -3.7l158.5 -57.0l45.0 -80.9l-4.5 -7.2l-225.3 76.2l-1.5 1.6l0.0 75.2l3.7 1.8l-2.0 5.7l-6.8 0.7l-12.2 15.1l-3.0 -1.4l-4.5 2.6l2.0 6.5l-75.6 104.8l-112.4 97.9l-4.3 -0.9l-110.6 -96.7l-75.5 -104.9l2.1 -6.4l-4.3 -2.9l-3.3 1.6l-12.1 -15.1l-7.7 -1.0l-2.0 -5.5l4.4 -2.0l0.0 -75.0l-1.1 -1.9l-242.2 -81.6l-0.2 -3.5l-7.0 -6.0l7.0 6.0l0.2 3.5l17.7 6.0l-1.9 6.5l-2.6 2.5l44.4 79.2l161.1 57.8l2.1 9.5l18.0 0.0l-18.0 0.0l-2.0 4.5l-113.0 0.1l-5.7 -6.2l-3.3 1.6l3.3 -1.6l5.7 6.2l6.0 -0.0l1.0 6.4l-2.1 2.5l36.1 50.4l136.7 34.3l0.3 3.8l8.0 5.0l-8.0 -5.0l-0.3 -3.8l-137.9 -35.0l-34.9 -49.7l2.1 -2.5l-2.0 -6.4l108.0 -0.0l2.0 -6.5l-2.0 -3.0l-0.1 -4.5l-161.1 -57.8l-44.4 -79.2l2.6 -2.5l-1.0 -4.0l3.0 1.0l1.9 -2.8l222.4 74.9l1.1 1.9l0.0 75.0l-4.4 3.0l2.0 4.5l6.0 0.0l5.2 4.3l8.5 11.8l3.3 -1.6l4.6 2.0l20.7 -55.9l-23.1 63.2l76.5 106.1l109.6 95.6l4.3 0.9l111.3 -97.0l76.6 -105.8l-33.3 -92.9l-5.8 -0.2l-16.9 11.0l-71.0 38.2l-23.7 95.6l-3.9 0.3l-4.0 9.0l-15.0 13.0l-14.0 2.0l-9.0 -3.0l-6.0 -5.0l-5.0 -5.0l-5.0 -10.0l-4.2 -1.5l-22.5 -93.1l-4.3 -0.4l-90.0 -48.0l-10.7 -2.6l4.8 -13.0l0.3 -11.4l13.9 -2.8l11.9 5.4l0.6 1.9l1.4 -0.9l3.6 3.0l1.4 -0.8l0.7 1.7l1.3 -0.7l0.7 1.6l1.3 -0.7l0.8 1.5l66.1 27.7l0.8 1.6l1.3 -0.7l13.9 8.2l7.0 1.0l27.0 18.0l2.0 91.0l-1.0 -90.0l26.0 -17.0l95.7 -45.5l9.2 -6.6l1.9 1.7l12.9 2.3l-0.6 -66.5l-31.8 -69.6l-3.4 2.1l-3.1 -1.7l-50.9 63.3l-121.0 -0.0l-50.9 -63.2l-3.1 1.6l-1.0 -1.0l1.3 -4.1l-5.7 -7.1l2.3 -2.9l0.0 -5.0";

/* The solid interiors the pen stroke cannot draw: the nose bridge and the two
   brow wedges, verbatim from the brand pen file. */
const PEN_MASS_D = "M410.5 245.0 L406.5 242.0 L396.5 237.0 L394.5 235.0 L391.5 234.0 L389.5 232.0 L386.5 231.0 L384.5 229.0 L381.5 228.0 L379.5 226.0 L376.5 225.0 L374.5 223.0 L371.5 222.0 L369.5 220.0 L364.5 218.0 L362.5 216.0 L349.5 209.0 L347.5 207.0 L342.5 205.0 L330.5 197.0 L325.5 195.0 L318.5 190.0 L315.5 189.0 L313.5 191.0 L313.0 185.5 L315.0 182.5 L318.0 172.5 L320.5 172.0 L323.5 176.0 L335.5 182.0 L337.5 182.0 L350.5 189.0 L352.5 189.0 L363.5 195.0 L365.5 195.0 L391.5 208.0 L393.5 208.0 L404.5 214.0 L406.5 214.0 L410.5 216.0 L411.0 218.5 L408.0 221.5 L408.0 227.5 L409.0 228.5 L409.0 231.5 L411.0 236.5 L410.5 245.0 Z M470.5 315.0 L458.0 302.5 L454.0 296.5 L454.0 293.5 L453.0 292.5 L453.0 289.5 L452.0 288.5 L452.0 285.5 L451.0 284.5 L451.0 281.5 L449.0 276.5 L449.0 272.5 L447.0 268.5 L447.0 264.5 L446.0 263.5 L446.0 260.5 L445.0 259.5 L445.0 256.5 L443.0 251.5 L443.0 247.5 L442.0 246.5 L442.0 243.5 L441.0 242.5 L441.0 239.5 L440.0 238.5 L440.0 235.5 L439.0 234.5 L439.0 231.5 L438.0 230.5 L438.0 227.5 L436.0 222.5 L435.0 214.5 L434.0 213.5 L434.0 211.5 L431.5 209.0 L428.0 207.5 L428.5 205.0 L432.5 204.0 L436.0 200.5 L436.0 198.5 L435.0 197.5 L435.0 191.5 L435.5 191.0 L440.5 195.0 L495.5 195.0 L497.5 194.0 L498.0 198.5 L496.0 199.5 L495.0 203.5 L497.5 207.0 L501.5 208.0 L536.5 191.0 L541.5 191.0 L542.0 192.5 L539.5 195.0 L508.5 210.0 L506.0 212.5 L506.0 215.5 L505.0 216.5 L505.0 219.5 L504.0 220.5 L504.0 223.5 L503.0 224.5 L503.0 227.5 L502.0 228.5 L502.0 231.5 L501.0 232.5 L501.0 235.5 L500.0 236.5 L500.0 239.5 L498.0 244.5 L498.0 248.5 L496.0 252.5 L495.0 260.5 L494.0 261.5 L494.0 264.5 L493.0 265.5 L493.0 268.5 L492.0 269.5 L492.0 272.5 L490.0 277.5 L490.0 281.5 L487.0 289.5 L486.0 297.5 L470.5 315.0 Z M470.5 371.0 L445.5 355.0 L443.0 352.5 L443.0 351.5 L447.0 348.5 L448.0 343.5 L447.0 342.5 L446.0 334.5 L445.0 333.5 L445.0 330.5 L444.0 329.5 L444.0 326.5 L443.0 325.5 L443.0 322.5 L442.0 321.5 L442.0 318.5 L440.0 313.5 L440.0 307.5 L441.5 307.0 L460.0 325.5 L460.0 326.5 L469.5 336.0 L470.5 336.0 L498.0 307.5 L498.0 306.5 L500.5 306.0 L501.0 312.5 L500.0 313.5 L500.0 316.5 L499.0 317.5 L499.0 320.5 L498.0 321.5 L498.0 324.5 L497.0 325.5 L497.0 328.5 L496.0 329.5 L496.0 332.5 L495.0 333.5 L495.0 336.5 L493.0 341.5 L493.0 346.5 L494.0 348.5 L497.0 350.5 L497.0 353.5 L470.5 371.0 Z";

/* The travelling dash: 832 of the pen's 9243 units (about 9%), sliding two
   full laps. The gap is one lap minus the dash (8411.45), so the dash's next
   pattern copy re-enters at the path start just as the first copy leaves —
   the notes' literal gap of 18486.9 (two laps) hides the second lap entirely,
   because the pattern's next dash sits a full pattern length ahead and enters
   0.1 units after the offset range ends. The dash animation itself is declared
   in CSS (src/styles/preloader.css) so it starts at first paint, before
   hydration: offset 0 → -18486.9, two laps, 1500ms linear. */
const PEN_DASHARRAY = "832 8411.45";

/* Beat timeline in ms, mirrored in src/styles/preloader.css:
   0-1500    dash travels the pen, two laps, linear; the completed pen and
             solid interiors fade in just before 1500
   1500-1740 cross-fade: pen + completed pen fade out while the exact finished
             mark fades in on the same beat; pen layers hide at 1740
   1740-2040 wordmark fades in and rises 10px
   2040-2290 hold, mark and wordmark together
   2290-2490 the lockup fades out
   2490-2740 the overlay dissolves. */
const T_HANDOVER = 1500;
const T_MARK_ONLY = 1740;
const T_LOCKUP_OUT = 2290;
const T_BG_OUT = 2490;
const T_GONE = 2740;

type Beat =
  | "dash"
  | "handover"
  | "mark-only"
  | "lockup-out"
  | "bg-out"
  | "gone";

const PRELOADER_CLASS = "wz-preloader";
const PRELOADER_SKIP_EVENT = "wz:preloader:skip";

let bootScriptHydrated = false;

/* Rendered in the layout head during SSR so the flag is written synchronously
   during HTML parsing, before the overlay's first paint. After hydration it
   returns null so a locale switch never renders a <script> on the client. */
export function PreloaderBootScript() {
  const [hydrated, setHydrated] = useState(bootScriptHydrated);

  useEffect(() => {
    bootScriptHydrated = true;
    setHydrated(true);
  }, []);

  if (hydrated) return null;

  return (
    <script
      dangerouslySetInnerHTML={{
        __html:
          '(function(){try{var k="wz:preloader:v2",d=document.documentElement;if(sessionStorage.getItem(k)==="1"){d.dataset.preloader="skip"}else{sessionStorage.setItem(k,"1");d.dataset.preloader="play"}}catch(e){}})();',
      }}
    />
  );
}

let dismissActivePreloader: (() => void) | null = null;
let playedThisDocument = false;

function getInitialBeat(): Beat {
  if (typeof document === "undefined") return "dash";
  if (playedThisDocument) return "gone";
  const root = document.documentElement;
  if (root.dataset.preloader === "play") return "dash";
  if (
    root.dataset.preloader === "skip" &&
    document.querySelector(`.${PRELOADER_CLASS}`)
  ) {
    return "dash";
  }
  try {
    if (sessionStorage.getItem(PRELOADER_SESSION_KEY) === "1") return "gone";
  } catch {
    /* storage unavailable: render the overlay and let the effect decide */
  }
  return "dash";
}

export function Preloader({ loadingLabel }: { loadingLabel: string }) {
  const [failed, setFailed] = useState(false);
  const [beat, setBeat] = useState<Beat>(getInitialBeat);
  const penRef = useRef<SVGPathElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  /* This ref survives StrictMode's effect re-run on the same instance but not
     a new locale layout mount, which must read the session key and skip. */
  const startedRef = useRef(false);
  const generationRef = useRef(0);

  useLayoutEffect(() => {
    const generation = ++generationRef.current;
    const root = document.documentElement;
    const bodyEl = document.body;

    /* A locale switch can leave the previous layout's overlay in the body
       while this one mounts. Dismiss it through its own state setter. */
    if (dismissActivePreloader) {
      const dismissPrevious = dismissActivePreloader;
      dismissActivePreloader = null;
      dismissPrevious();
    }

    const bootedForPlay = root.dataset.preloader === "play";
    const seen = (() => {
      try {
        return sessionStorage.getItem(PRELOADER_SESSION_KEY) === "1";
      } catch {
        return false;
      }
    })();

    if (seen && !startedRef.current && !bootedForPlay) {
      playedThisDocument = true;
      root.dataset.preloader = "skip";
      setBeat("gone");
      window.dispatchEvent(new Event(PRELOADER_SKIP_EVENT));
      return;
    }

    if (bootedForPlay) delete root.dataset.preloader;
    playedThisDocument = true;

    if (!startedRef.current) {
      startedRef.current = true;
      try {
        sessionStorage.setItem(PRELOADER_SESSION_KEY, "1");
      } catch {
        /* private mode: the overlay simply plays again */
      }
    }
    delete root.dataset.preloader;

    /* Lock the page while the overlay runs. html keeps overflow-y: scroll and
       its permanent gutter (layout inline head style), so the layout width
       never changes and the content does not shift; the body is pinned in
       place instead, offset by the current scroll, leaving html's overflow
       untouched, and is unpinned at the same beat the lock is released,
       restoring the scroll position and any URL hash target. */
    const prev = {
      bodyPosition: bodyEl.style.position,
      bodyTop: bodyEl.style.top,
      bodyInsetInline: bodyEl.style.insetInline,
    };
    const lockedScrollY = window.scrollY;
    bodyEl.style.position = "fixed";
    bodyEl.style.top = `-${lockedScrollY}px`;
    bodyEl.style.insetInline = "0";
    let released = false;
    const releaseScroll = () => {
      if (released) return;
      released = true;
      bodyEl.style.position = prev.bodyPosition;
      bodyEl.style.top = prev.bodyTop;
      bodyEl.style.insetInline = prev.bodyInsetInline;
      window.scrollTo({ top: lockedScrollY, behavior: "instant" });
      const hash = window.location.hash;
      if (hash.length > 1) {
        let id = hash.slice(1);
        try {
          id = decodeURIComponent(id);
        } catch {
          /* keep the raw fragment */
        }
        const target = document.getElementById(id);
        if (target) {
          const padding =
            parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
          const top = target.getBoundingClientRect().top + window.scrollY - padding;
          window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
        }
      }
    };

    const timers: ReturnType<typeof setTimeout>[] = [];
    const dismiss = () => {
      timers.forEach(clearTimeout);
      releaseScroll();
      setBeat("gone");
    };
    dismissActivePreloader = dismiss;
    window.addEventListener(PRELOADER_SKIP_EVENT, dismiss);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      /* no dash, no drawing: the finished mark and the wordmark, straight away */
      setBeat("mark-only");
    } else {
      try {
        const pen = penRef.current;
        if (
          !pen ||
          typeof pen.getTotalLength !== "function" ||
          !Number.isFinite(pen.getTotalLength())
        ) {
          throw new Error("pen path unavailable");
        }
      } catch {
        setFailed(true);
      }
    }

    /* the beats run to the same schedule in every case, reduced motion
       included: the state it starts on simply already shows the mark.
       The CSS dash starts at first paint, which can be before hydration, so
       the handover is measured from the dash animation's own clock: the
       handover fires when the pen reaches 1500ms, not 1500ms after mount. */
    let elapsed = 0;
    try {
      const anims =
        typeof penRef.current?.getAnimations === "function"
          ? penRef.current.getAnimations()
          : [];
      const current = anims[0]?.currentTime;
      if (typeof current === "number" && Number.isFinite(current)) {
        elapsed = Math.max(0, current);
      }
    } catch {
      /* no animation timeline: fall back to mount-relative beats */
    }
    const offset = reduced ? 0 : Math.min(elapsed, T_HANDOVER);
    const at = (t: number) => Math.max(0, t - offset);

    if (!reduced) {
      timers.push(setTimeout(() => setBeat("handover"), at(T_HANDOVER)));
      timers.push(setTimeout(() => setBeat("mark-only"), at(T_MARK_ONLY)));
    }
    timers.push(setTimeout(() => setBeat("lockup-out"), at(T_LOCKUP_OUT)));
    timers.push(setTimeout(() => setBeat("bg-out"), at(T_BG_OUT)));
    timers.push(
      setTimeout(() => {
        if (dismissActivePreloader === dismiss) dismissActivePreloader = null;
        window.removeEventListener(PRELOADER_SKIP_EVENT, dismiss);
        setBeat("gone");
        root.dataset.preloader = "skip";
        releaseScroll();
      }, at(T_GONE)),
    );

    return () => {
      timers.forEach(clearTimeout);
      if (dismissActivePreloader === dismiss) dismissActivePreloader = null;
      window.removeEventListener(PRELOADER_SKIP_EVENT, dismiss);
      releaseScroll();
      setTimeout(() => {
        if (generationRef.current === generation) startedRef.current = false;
      }, 0);
    };
  }, []);

  if (beat === "gone") return null;

  /* The overlay takes clicks for its whole run, so it announces itself once
     instead of being invisible to assistive tech. That line is visually
     hidden: what the screen shows is the mark and the wordmark only. */
  return (
    <div ref={overlayRef} className="wz-preloader" data-beat={beat} role="status">
      <span className="sr-only">{loadingLabel}</span>
      <div className="wz-preloader__lockup">
        {failed ? (
          <p className="wz-preloader__fallback" aria-hidden="true">
            WIZNUX
          </p>
        ) : (
          <svg
            className="wz-preloader__mark"
            viewBox={MARK_VIEWBOX}
            preserveAspectRatio="xMidYMid meet"
            focusable="false"
            aria-hidden="true"
          >
            <defs>
              <clipPath id="wz-pen-clip" clipPathUnits="userSpaceOnUse">
                <path d={MARK_D} />
              </clipPath>
            </defs>
            <g clipPath="url(#wz-pen-clip)">
              <path
                ref={penRef}
                className="wz-preloader__pen"
                d={PEN_D}
                fill="none"
                stroke="#fff"
                strokeWidth={16}
                strokeLinecap="butt"
                strokeLinejoin="miter"
                strokeMiterlimit={12}
                strokeDasharray={PEN_DASHARRAY}
              />
              <path
                className="wz-preloader__pen-full"
                d={PEN_D}
                fill="none"
                stroke="#fff"
                strokeWidth={16}
                strokeLinecap="butt"
                strokeLinejoin="miter"
                strokeMiterlimit={12}
              />
              <path className="wz-preloader__pen-mass" d={PEN_MASS_D} fill="#fff" />
            </g>
            <path
              className="wz-preloader__fill"
              d={MARK_D}
              fill="#fff"
              fillRule="evenodd"
            />
          </svg>
        )}
        <span className="wz-preloader__word" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/wiznux-lockup-cutout.png"
            alt=""
            className="wz-preloader__word-img"
          />
        </span>
      </div>
    </div>
  );
}
