import { useState, useEffect } from "react";
import Robot3D from "./components/Robot3D";

export default function App() {
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => {
      // Normalize cursor to [-1, 1] for both axes
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -((e.clientY / window.innerHeight) * 2 - 1);
      setCursor({ x, y });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div className="w-screen h-screen bg-black overflow-hidden relative">
      <Robot3D cursor={cursor} />
      <div className="absolute top-0 left-0 w-full flex flex-col items-center z-10 pointer-events-none select-none">
        <h1 className="mt-8 text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg tracking-tight">
          <span className="text-cyan-400">Futuristic 3D Robot</span>
        </h1>
        <p className="mt-2 text-lg md:text-2xl text-slate-200/80 font-medium drop-shadow">
          Ultra-premium, cinematic, interactive experience
        </p>
      </div>
    </div>
  );
}
