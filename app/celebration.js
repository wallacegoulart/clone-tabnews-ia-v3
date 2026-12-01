"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Celebration() {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const resize = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    resize();
    setActive(true);
    window.addEventListener("resize", resize);
    const timer = setTimeout(() => setActive(false), 7000);
    return () => { window.removeEventListener("resize", resize); clearTimeout(timer); };
  }, []);

  return active ? <Confetti {...size} recycle={false} numberOfPieces={180} colors={["#f05a36", "#f6bd60", "#1f594e", "#98b9a4"]} style={{ position: "fixed", zIndex: 10, pointerEvents: "none" }} /> : null;
}
