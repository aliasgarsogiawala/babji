"use client";
import { useRef, useState } from "react";
import { Play, Volume2, VolumeX } from "lucide-react";

export default function InterviewPlayer({ src, poster }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const start = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = false;
    setMuted(false);
    const p = v.play();
    if (p && typeof p.then === "function") {
      p.then(() => setPlaying(true)).catch(() => {
        // Fallback: try muted playback
        v.muted = true;
        setMuted(true);
        v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
      });
    } else {
      setPlaying(true);
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <div className="interview-frame" data-testid="interview-player">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        playsInline
        preload="metadata"
        controls={playing}
        onEnded={() => setPlaying(false)}
        onPause={() => setPlaying(false)}
      />
      {!playing && (
        <div className="play-overlay" onClick={start} data-testid="interview-play-btn" role="button" aria-label="Play interview">
          <div className="play-btn">
            <Play size={30} fill="currentColor" />
          </div>
        </div>
      )}
      {playing && (
        <button
          data-testid="interview-mute-toggle"
          onClick={toggleMute}
          className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/50 backdrop-blur text-cream flex items-center justify-center hover:bg-black/70 transition-colors"
          aria-label={muted ? "Unmute" : "Mute"}
        >
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      )}
    </div>
  );
}
