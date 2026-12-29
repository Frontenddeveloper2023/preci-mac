"use client";

import { useRef, useState } from "react";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Flight route loop (starts near the button, ends on the tick)
const ROUTE =
  "M82 380C110 398 170 394 205 378S262 320 255 290S200 232 155 233S120 270 125 320" +
  "S150 357 195 356S300 330 306 250S260 168 190 167L90 170C45 168 20 140 20 118S35 94 65 92";

const frame = () => new Promise((resolve) => requestAnimationFrame(resolve));

const center = (rect) => ({
  x: rect.left + rect.width / 2 + window.scrollX,
  y: rect.top + rect.height / 2 + window.scrollY,
});

// Lives on document.body, so it keeps flying after the form is removed
async function flyToTick(fromRect, showCard) {
  const from = center(fromRect);
  const hide = document.createElement("style");
  hide.textContent = "[data-send-target]{opacity:0}";
  document.head.appendChild(hide);
  let plane;

  try {
    showCard?.();
    await frame();
    await frame();
    const target = document.querySelector("[data-send-target]");
    if (!target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    target.scrollIntoView({ block: "nearest" });
    const to = center(target.getBoundingClientRect());

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", ROUTE);
    const length = path.getTotalLength();
    const k = Math.min(1, window.innerWidth / 700);
    const first = path.getPointAtLength(0);
    const last = path.getPointAtLength(length);

    const at = (t) => {
      const p = path.getPointAtLength(length * t);
      return {
        x: p.x * k + (from.x - first.x * k) * (1 - t) + (to.x - last.x * k) * t,
        y: p.y * k + (from.y - first.y * k) * (1 - t) + (to.y - last.y * k) * t,
      };
    };

    const frames = Array.from({ length: 121 }, (_, i) => {
      const t = i / 120;
      const a = at(Math.max(0, t - 0.005));
      const b = at(Math.min(1, t + 0.005));
      const p = at(t);
      const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + 45;
      return { p, angle };
    });

    for (let i = 1; i < frames.length; i++) {
      while (frames[i].angle - frames[i - 1].angle > 180) frames[i].angle -= 360;
      while (frames[i].angle - frames[i - 1].angle < -180) frames[i].angle += 360;
    }

    plane = document.createElement("div");
    plane.style.cssText =
      "position:absolute;left:0;top:0;width:44px;height:44px;z-index:9999;pointer-events:none";
    plane.innerHTML =
      '<svg viewBox="0 0 48 48" width="44" height="44"><path fill="#e87717" d="M43 7L10 19c-1.8.7-1.7 2.2 0 2.8l8.5 2.9 3.2 10.4c.5 1.6 1.7 1.9 2.9.7l4.9-4.7 8.4 6.2c1.6 1.1 2.9.5 3.3-1.4L46.6 10c.4-2.3-1.2-3.8-3.6-3z"/></svg>';
    document.body.appendChild(plane);

    await plane.animate(
      frames.map(({ p, angle }, i) => ({
        transform: `translate(${p.x - 22}px, ${p.y - 22}px) rotate(${angle}deg) scale(${i > 108 ? (120 - i) / 12 : 1})`,
      })),
      { duration: 2200, easing: "ease-in-out", fill: "forwards" }
    ).finished;

    hide.remove();
    target.animate(
      [{ transform: "scale(0)" }, { transform: "scale(1.3)" }, { transform: "scale(1)" }],
      { duration: 450, easing: "ease-out" }
    );
  } finally {
    plane?.remove();
    hide.remove();
  }
}

const LABELS = {
  idle: "Submit now",
  sending: "Sending…",
  flying: "Sent",
  falling: "Failed",
  error: "Try again",
};

/**
 * onSend: async function. Resolve = success, throw = failure.
 * onSuccess: shows the thank-you card. Put data-send-target on its tick circle.
 */
export default function SendButton({ onSend, onSuccess }) {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const busy = useRef(false);
  const icon = useRef(null);

  async function handleClick(e) {
    e.preventDefault();
    if (busy.current) return;

    const form = e.currentTarget.form;
    if (form && !form.reportValidity()) return;

    busy.current = true;
    setError("");
    setStatus("sending");

    try {
      const [result] = await Promise.allSettled([
        Promise.resolve().then(onSend),
        wait(900),
      ]);
      if (result.status === "rejected") throw result.reason;

      const fromRect = icon.current.getBoundingClientRect();
      setStatus("flying");
      await flyToTick(fromRect, onSuccess).catch(console.error);
      setStatus("idle");
    } catch (err) {
      setStatus("falling");
      await wait(800);
      setError(err?.message || "Message not sent. Please try again.");
      setStatus("error");
    } finally {
      busy.current = false;
    }
  }

  const locked = ["sending", "flying", "falling"].includes(status);

  return (
    <div className="sb-wrap">
      <style>{css}</style>

      <button
        type="submit"
        className={`sb sb--${status}`}
        onClick={handleClick}
        aria-disabled={locked}
      >
        <span aria-live="polite">{LABELS[status]}</span>

        <span ref={icon} className="sb-icon" aria-hidden="true">
          {status === "error" ? (
            <svg viewBox="0 0 24 24">
              <path className="sb-cross" d="M7 7l10 10M17 7L7 17" />
            </svg>
          ) : (
            <svg viewBox="0 0 48 48" className="sb-plane">
              <path
                className="sb-body"
                d="M43 7L10 19c-1.8.7-1.7 2.2 0 2.8l8.5 2.9 3.2 10.4c.5 1.6 1.7 1.9 2.9.7l4.9-4.7 8.4 6.2c1.6 1.1 2.9.5 3.3-1.4L46.6 10c.4-2.3-1.2-3.8-3.6-3zM20 25.5L38 14 24 29l-1 5z"
                fillRule="evenodd"
              />
              <path className="sb-lines" d="M3 29l7-3M6 39l9-7M17 43l3-3" />
            </svg>
          )}
        </span>
      </button>

      {error && (
        <p className="sb-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

const css = `
.sb-wrap { display: inline-block; }
.sb-error { color: #d7141a; font-size: 13px; margin: 12px 0 0; font-weight: 500; }
.sb {
  display: flex; align-items: center; gap: 18px;
  min-width: 200px; justify-content: space-between;
  padding: 8px 8px 8px 28px; border: 0; border-radius: 999px;
  background: #e87717; color: #fff; font: inherit; font-weight: 700;
  text-transform: uppercase; letter-spacing: 0.05em; font-size: 13px;
  cursor: pointer; transition: background .3s, box-shadow .3s;
  box-shadow: 0 4px 14px rgba(232, 119, 23, 0.28);
}
.sb:hover { box-shadow: 0 6px 18px rgba(232, 119, 23, 0.38); }
.sb:focus-visible { outline: 3px solid #14171d; outline-offset: 3px; }
.sb[aria-disabled="true"] { cursor: default; }
.sb--falling, .sb--error { background: #d7141a; box-shadow: 0 4px 14px rgba(215, 20, 26, 0.28); }
.sb-icon {
  width: 40px; height: 40px; border-radius: 50%; background: #14171d;
  display: grid; place-items: center; flex-shrink: 0;
}
.sb-icon svg { width: 26px; height: 26px; overflow: visible; }
.sb-body { fill: #fff; }
.sb-lines, .sb-cross {
  fill: none; stroke: #fff; stroke-width: 3;
  stroke-linecap: round; stroke-linejoin: round;
}
.sb--sending .sb-plane { animation: sb-shake .18s linear infinite; }
.sb--sending .sb-lines { stroke-dasharray: 5 4; animation: sb-wind .3s linear infinite; }
.sb--flying .sb-plane { visibility: hidden; }
.sb--falling .sb-plane { animation: sb-fall .8s ease-in forwards; }
.sb--error .sb-icon { animation: sb-pop .35s ease-out; }

@keyframes sb-shake {
  0%, 100% { transform: translate(0, 0) rotate(0); }
  25% { transform: translate(1px, -2px) rotate(-5deg); }
  75% { transform: translate(-1px, 2px) rotate(5deg); }
}
@keyframes sb-wind { to { stroke-dashoffset: 18; } }
@keyframes sb-fall {
  20% { transform: translateY(-6px) rotate(-10deg); }
  to { transform: translate(8px, 60px) rotate(140deg); opacity: 0; }
}
@keyframes sb-pop { 0% { transform: scale(.5); } 70% { transform: scale(1.15); } }

@media (prefers-reduced-motion: reduce) {
  .sb-plane, .sb-lines, .sb-icon { animation: none !important; }
}
`;
