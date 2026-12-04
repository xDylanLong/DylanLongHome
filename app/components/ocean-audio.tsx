"use client";

import { useRef, useState } from "react";
import { siteCopy } from "../site-data";
import { useLanguage } from "./language-provider";

export function OceanAudio() {
  const { language } = useLanguage();
  const copy = siteCopy[language].audio;
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  async function toggleAudio() {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    setFailed(false);
    try {
      await audio.play();
    } catch {
      setFailed(true);
    }
  }

  return (
    <>
      <audio ref={audioRef} loop preload="none" src="/ocean-bgm.mp3"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => { setPlaying(false); setFailed(true); }}
      />
      <button className={`audio-control${playing ? " is-playing" : ""}`} type="button"
        onClick={toggleAudio} aria-label={copy.label} aria-pressed={playing} title={failed ? copy.error : copy.label}
      >
        <span className="audio-wave" aria-hidden="true"><i /><i /><i /></span>
        <span className="audio-state" aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
      </button>
      <span className="sr-only" role="status">{failed ? copy.error : ""}</span>
    </>
  );
}
