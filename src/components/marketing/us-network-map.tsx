"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "motion/react";
import { routeId, usMap, type CityId } from "@/components/marketing/us-map-geometry";
import { cn } from "@/lib/utils";

/** A pulse along one drawn route. A later socket or API can pass these in, or call the same path the simulator uses. */
export type NetworkPulse = {
  from: CityId;
  to: CityId;
  intensity?: number;
};

const SVG_NS = "http://www.w3.org/2000/svg";
const BACKBONE = new Set(["atlanta|dallas", "chicago|new-york"]);
const LAND_CLIPS = [
  { src: "/video/hero-engineers.mp4", poster: "/images/editorial/hero-engineers.jpg" },
  { src: "/video/hero-meeting.mp4", poster: "/images/editorial/hero-meeting.jpg" },
] as const;
const CLIP_FADE_MS = 1100;

function playFromStart(video: HTMLVideoElement) {
  const start = () => {
    void video.play().catch(() => undefined);
  };
  if (!video.ended && video.currentTime < 0.05) {
    start();
    return;
  }
  const onSeeked = () => {
    video.removeEventListener("seeked", onSeeked);
    start();
  };
  video.addEventListener("seeked", onSeeked);
  video.currentTime = 0;
}

function heat(path: SVGPathElement | undefined) {
  if (!path) return;
  path.dataset.hot = "true";
  window.setTimeout(() => {
    delete path.dataset.hot;
  }, 900);
  depart(path);
}

function depart(path: SVGPathElement) {
  const d = path.getAttribute("d");
  const parent = path.parentElement;
  if (!d || !parent || path.dataset.burst === "true") return;
  path.dataset.burst = "true";
  const count = 2 + Math.floor(Math.random() * 2);
  for (let index = 0; index < count; index += 1) {
    const circle = document.createElementNS(SVG_NS, "circle");
    circle.setAttribute("r", "2.3");
    circle.setAttribute("fill", "#f4fdff");
    const motion = document.createElementNS(SVG_NS, "animateMotion");
    motion.setAttribute("dur", "2.6s");
    motion.setAttribute("begin", `${(index * 0.22).toFixed(2)}s`);
    motion.setAttribute("repeatCount", "1");
    motion.setAttribute("path", d);
    circle.append(motion);
    parent.append(circle);
    const remove = () => circle.remove();
    motion.addEventListener("endEvent", remove);
    window.setTimeout(remove, 3400);
  }
  window.setTimeout(() => {
    delete path.dataset.burst;
  }, 2800);
}

function RouteTraffic({ d, duration, index, backbone }: { d: string; duration: number; index: number; backbone: boolean }) {
  const phase = (index % 7) * 0.45;
  const returning = duration * 1.22;
  return (
    <>
      <circle r="2.1" fill="#f4fdff">
        <animateMotion dur={`${duration}s`} begin={`${-phase}s`} repeatCount="indefinite" path={d} />
      </circle>
      <circle r="1.6" fill="#c9f6ff" opacity="0.8">
        <animateMotion
          dur={`${returning.toFixed(2)}s`}
          begin={`${-(phase + duration * 0.41)}s`}
          repeatCount="indefinite"
          path={d}
          keyPoints="1;0"
          keyTimes="0;1"
          calcMode="linear"
        />
      </circle>
      {backbone ? (
        <circle r="1.45" fill="#f6d48a">
          <animateMotion dur={`${(duration * 0.42).toFixed(2)}s`} begin={`${-(phase * 0.5)}s`} repeatCount="indefinite" path={d} />
        </circle>
      ) : null}
    </>
  );
}

function useIsClient() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export function UsNetworkMap({ className, activity }: { className?: string; activity?: readonly NetworkPulse[] }) {
  const reduced = useReducedMotion();
  const client = useIsClient();
  const live = client && reduced === false;
  const [active, setActive] = useState(0);
  const [holding, setHolding] = useState(false);
  const activeRef = useRef(0);
  const routes = useRef(new Map<string, SVGPathElement>());
  const media = useRef<Array<HTMLVideoElement | null>>([]);
  const clipId = useId().replace(/:/g, "");

  useEffect(() => {
    activeRef.current = active;
    if (!live) return;
    media.current.forEach((video, index) => {
      if (!video) return;
      if (index === active) playFromStart(video);
      else video.pause();
    });
  }, [active, live]);

  useEffect(() => {
    if (!live) return;
    const video = media.current[active];
    if (!video) return;
    if (holding) video.pause();
    else if (video.paused) void video.play().catch(() => undefined);
  }, [active, holding, live]);

  useEffect(() => {
    if (!live) return;
    const apply = (event: NetworkPulse) => heat(routes.current.get(routeId(event.from, event.to)));
    if (activity) {
      for (const event of activity) apply(event);
      return;
    }
    let timer = 0;
    const tick = () => {
      const route = usMap.routes[Math.floor(Math.random() * usMap.routes.length)];
      apply({ from: route.from, to: route.to });
      timer = window.setTimeout(tick, 1200 + Math.random() * 1400);
    };
    timer = window.setTimeout(tick, 600);
    return () => window.clearTimeout(timer);
  }, [activity, live]);

  return (
    <div className={cn("relative h-full w-full", className)}>
    <svg
      viewBox={`0 0 ${usMap.width} ${usMap.height}`}
      preserveAspectRatio="xMidYMid meet"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${clipId}-depth`} cx="50%" cy="42%" r="62%">
          <stop offset="0%" stopColor="#12385f" stopOpacity="0.55" />
          <stop offset="70%" stopColor="#191a1c" stopOpacity="0" />
        </radialGradient>
        <clipPath id={clipId}>
          {usMap.states.map((state) => (
            <path key={state.id} d={state.d} />
          ))}
        </clipPath>
      </defs>
      <rect width={usMap.width} height={usMap.height} fill={`url(#${clipId}-depth)`} />
      <g clipPath={`url(#${clipId})`} opacity={0.7}>
        {live ? (
          LAND_CLIPS.map((clip, index) => (
            <foreignObject
              key={clip.src}
              x={0}
              y={0}
              width={usMap.width}
              height={usMap.height}
              style={{ opacity: index === active ? 1 : 0, transition: `opacity ${CLIP_FADE_MS}ms ease` }}
            >
              <video
                ref={(node) => {
                  media.current[index] = node;
                }}
                src={clip.src}
                poster={clip.poster}
                muted
                playsInline
                preload="auto"
                onEnded={() => {
                  if (index !== activeRef.current) return;
                  setActive((value) => (value + 1) % LAND_CLIPS.length);
                }}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </foreignObject>
          ))
        ) : (
          <foreignObject x={0} y={0} width={usMap.width} height={usMap.height}>
            <img src={LAND_CLIPS[0].poster} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </foreignObject>
        )}
      </g>
      {usMap.states.map((state) => (
        <path key={state.id} d={state.d} fill="#0c2a4a" fillOpacity={0.22} stroke="none" />
      ))}
      {usMap.dots.map((dot, index) => (
        <circle key={index} cx={dot.x} cy={dot.y} r="1.15" fill="#8fe7ff" opacity="0.72" />
      ))}
      <path d={usMap.borders} fill="none" stroke="#7ad4ee" strokeWidth="0.8" strokeOpacity="0.38" vectorEffect="non-scaling-stroke" />
      <path d={usMap.outline} fill="none" stroke="#d7f7ff" strokeWidth="1.35" strokeOpacity="0.9" vectorEffect="non-scaling-stroke" />
      {usMap.routes.map((route, index) => (
        <g key={route.id}>
          <path d={route.d} fill="none" stroke="#7ee7ff" strokeWidth="4" strokeOpacity="0.08" strokeLinecap="round" />
          <path
            ref={(node) => {
              if (node) routes.current.set(route.id, node);
              else routes.current.delete(route.id);
            }}
            d={route.d}
            className="us-route"
            fill="none"
            stroke="#9aefff"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          {live ? <RouteTraffic d={route.d} duration={route.duration} index={index} backbone={BACKBONE.has(route.id)} /> : null}
        </g>
      ))}
      {usMap.cities.map((city, index) => {
        const amber = city.tone === "amber";
        return (
          <g key={city.id}>
            <motion.circle
              cx={city.x}
              cy={city.y}
              r={amber ? 18 : 15}
              fill={amber ? "#e4b15a" : "#3ad4f0"}
              initial={false}
              animate={live ? { opacity: [0.12, 0.34, 0.12] } : { opacity: 0.18 }}
              transition={
                live
                  ? { duration: 3.1 + (index % 5) * 0.55, repeat: Infinity, ease: "easeInOut", delay: (index % 7) * 0.18 }
                  : { duration: 0 }
              }
            />
            <circle cx={city.x} cy={city.y} r={amber ? 6.5 : 5.5} fill="none" stroke={amber ? "#f0c56a" : "#b7f4ff"} strokeWidth="1" opacity="0.8" />
            <circle cx={city.x} cy={city.y} r={amber ? 3.4 : 2.8} fill={amber ? "#f6d48a" : "#f4fdff"} />
          </g>
        );
      })}
    </svg>
      {live ? (
        <button
          type="button"
          className="pointer-events-auto absolute right-3 bottom-3 z-10 min-h-11 rounded-full border border-white/25 bg-canvas/85 px-3 text-xs text-ink transition-colors hover:border-white/50"
          aria-pressed={holding}
          onClick={() => setHolding((value) => !value)}
        >
          {holding ? "Play footage" : "Pause footage"}
        </button>
      ) : null}
    </div>
  );
}
