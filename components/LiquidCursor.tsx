"use client";

import { useEffect, useRef } from "react";
import "./LiquidCursor.css";

export default function LiquidCursor() {
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = cursor.current;
    if (!element) return;
    const media = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let x = 0, y = 0, targetX = 0, targetY = 0;
    let visible = false;
    const animate = () => {
      const dx = targetX - x, dy = targetY - y;
      x += dx * .22;
      y += dy * .22;
      const stretch = Math.min(Math.hypot(dx, dy) / 180, .35);
      const angle = Math.atan2(dy, dx) * 180 / Math.PI;
      element.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${angle}deg) scale(${1 + stretch}, ${1 - stretch * .5})`;
      frame = Math.abs(dx) + Math.abs(dy) > .1 ? requestAnimationFrame(animate) : 0;
    };
    const hide = () => {
      visible = false;
      element.dataset.visible = "false";
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse") { hide(); return; }
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) { x = targetX; y = targetY; }
      visible = true;
      element.dataset.visible = "true";
      const target = event.target instanceof Element ? event.target : null;
      element.dataset.interactive = String(!!target?.closest('a,button,input,textarea,select,summary,[role="button"]'));
      if (!frame) frame = requestAnimationFrame(animate);
    };
    const press = () => { element.dataset.pressed = "true"; };
    const release = () => { element.dataset.pressed = "false"; };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", press, { passive: true });
    window.addEventListener("pointerup", release, { passive: true });
    window.addEventListener("blur", hide);
    document.documentElement.addEventListener("pointerleave", hide);
    document.addEventListener("visibilitychange", hide);
    media.addEventListener("change", hide);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("blur", hide);
      document.documentElement.removeEventListener("pointerleave", hide);
      document.removeEventListener("visibilitychange", hide);
      media.removeEventListener("change", hide);
    };
  }, []);

  return <div ref={cursor} className="liquid-cursor" aria-hidden="true"><span /></div>;
}
