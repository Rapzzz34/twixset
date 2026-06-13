import { useEffect, useState } from "react";

interface LoadingScreenProps {
  onDone: () => void;
}

export function LoadingScreen({ onDone }: LoadingScreenProps) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 200);
    const t2 = setTimeout(() => setPhase(2), 1700);
    const t3 = setTimeout(() => onDone(), 2200);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onDone]);

  const filmCells = Array.from({ length: 40 });

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: "#000",
        opacity: phase === 2 ? 0 : 1,
        transition: "opacity 0.5s ease-out",
        pointerEvents: phase === 2 ? "none" : "all",
      }}
    >
      {/* Top film strip */}
      <div className="absolute top-0 left-0 right-0 h-10 bg-[#0a0a0a] flex overflow-hidden border-b border-white/5">
        <div className="flex" style={{ animation: "filmScroll 3s linear infinite" }}>
          {filmCells.map((_, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-8 h-6 m-2 rounded-sm border border-white/10"
              style={{ background: "rgba(255,255,255,0.02)" }}
            />
          ))}
        </div>
      </div>

      {/* Main logo */}
      <div className="text-center space-y-3 px-8">
        <div
          style={{
            animation: phase >= 1 ? "loadIn 0.9s ease-out forwards" : "none",
            opacity: 0,
          }}
        >
          <div className="text-5xl sm:text-7xl font-black tracking-[0.18em] text-white">
            TWIXTOR
          </div>
          <div className="text-xs sm:text-sm tracking-[0.6em] text-white/40 mt-1 font-light">
            ARCHIVE
          </div>
        </div>

        {/* Tagline */}
        <div
          className="text-white/30 text-xs tracking-widest mt-4"
          style={{
            animation: phase >= 1 ? "loadIn 0.9s ease-out 0.4s both" : "none",
          }}
        >
          Premium Slow-Motion K-Drama Clips
        </div>

        {/* Progress bar */}
        <div className="mt-8 w-40 sm:w-56 h-[1px] bg-white/10 mx-auto rounded-full overflow-hidden">
          <div
            className="h-full bg-white rounded-full"
            style={{
              animation: phase >= 1 ? "loadBar 1.4s ease-out forwards" : "none",
            }}
          />
        </div>
      </div>

      {/* Bottom film strip */}
      <div className="absolute bottom-0 left-0 right-0 h-10 bg-[#0a0a0a] flex overflow-hidden border-t border-white/5">
        <div className="flex" style={{ animation: "filmScroll 3s linear infinite reverse" }}>
          {filmCells.map((_, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-8 h-6 m-2 rounded-sm border border-white/10"
              style={{ background: "rgba(255,255,255,0.02)" }}
            />
          ))}
        </div>
      </div>

      {/* Subtle center glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(255,255,255,0.03) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
