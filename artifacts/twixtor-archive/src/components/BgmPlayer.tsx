import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Music } from "lucide-react";

interface BgmPlayerProps {
  src: string;
}

export function BgmPlayer({ src }: BgmPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 3000);
  }, []);

  useEffect(() => {
    if (!audioRef.current || !src) return;
    const audio = audioRef.current;
    audio.volume = 0.3;
    audio.loop = true;

    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = null;
      navigator.mediaSession.setActionHandler("play", null);
      navigator.mediaSession.setActionHandler("pause", null);
      navigator.mediaSession.setActionHandler("previoustrack", null);
      navigator.mediaSession.setActionHandler("nexttrack", null);
    }

    const tryPlay = () => {
      audio.play()
        .then(() => {
          setPlaying(true);
          if ("mediaSession" in navigator) {
            navigator.mediaSession.metadata = null;
          }
        })
        .catch(() => {});
    };
    tryPlay();
    document.addEventListener("click", tryPlay, { once: true });
    return () => document.removeEventListener("click", tryPlay);
  }, [src]);

  const toggle = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !muted;
    setMuted(!muted);
  };

  if (!src) return null;

  return (
    <>
      <audio ref={audioRef} src={src} preload="none" />
      <div
        className="fixed bottom-6 right-6 z-[500] flex items-center gap-2 transition-all duration-500"
        style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)" }}
      >
        <div className="glass-panel-strong rounded-full px-3 py-2 flex items-center gap-2 border border-white/10">
          <Music className="h-3 w-3 text-white/40" />
          <button
            onClick={toggleMute}
            className="text-white/50 hover:text-white transition-colors"
            title={muted ? "Unmute" : "Mute"}
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
          <button
            onClick={toggle}
            className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
              playing ? "bg-white/20 text-white" : "bg-white/5 text-white/30"
            }`}
          >
            {playing ? (
              <span className="flex gap-0.5">
                <span className="w-0.5 h-3 bg-current rounded animate-pulse" />
                <span className="w-0.5 h-3 bg-current rounded animate-pulse [animation-delay:0.1s]" />
                <span className="w-0.5 h-3 bg-current rounded animate-pulse [animation-delay:0.2s]" />
              </span>
            ) : (
              <span className="text-[8px] ml-0.5">▶</span>
            )}
          </button>
        </div>
      </div>
    </>
  );
}
