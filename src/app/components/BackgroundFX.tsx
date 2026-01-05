"use client";

import { useEffect, useRef } from "react";

export default function BackgroundFX() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;

    const move = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = Math.round((e.clientX / window.innerWidth) * 100);
        const y = Math.round((e.clientY / window.innerHeight) * 100);
        el.style.setProperty("--mx", `${x}%`);
        el.style.setProperty("--my", `${y}%`);
      });
    };

    window.addEventListener("mousemove", move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={
        {
          ["--mx" as any]: "50%",
          ["--my" as any]: "30%",
        } as React.CSSProperties
      }
    >
      <div className="absolute inset-0 bg-aurora [background-size:200%_200%] animate-gradientShift" />
      <div className="absolute inset-0 opacity-[0.10] [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:56px_56px]" />
      <div className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-cyan-400/30 blur-3xl mix-blend-screen animate-floaty" />
      <div className="absolute -right-48 top-10 h-[30rem] w-[30rem] rounded-full bg-violet-400/25 blur-3xl mix-blend-screen animate-floaty [animation-delay:-2s]" />
      <div className="absolute left-1/3 -bottom-56 h-[36rem] w-[36rem] rounded-full bg-emerald-400/20 blur-3xl mix-blend-screen animate-floaty [animation-delay:-4s]" />
      <div className="absolute left-1/2 top-1/2 h-[52rem] w-[52rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 blur-[1px] opacity-40 animate-slowSpin" />
      <div className="absolute inset-0 opacity-70 [background-image:radial-gradient(700px_circle_at_var(--mx)_var(--my),rgba(255,255,255,0.14),transparent_60%)]" />
      <div className="absolute inset-0 [background-image:radial-gradient(900px_circle_at_50%_30%,transparent_40%,rgba(2,6,23,0.85)_85%)]" />
    </div>
  );
}
