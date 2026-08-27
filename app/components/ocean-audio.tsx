"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "./language-provider";

export function OceanAudio() {
  const { language } = useLanguage();
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const autoplayWaitingRef = useRef(true);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    let disposed = false;

    const syncPlayingState = () => {
      if (!disposed) setPlaying(!audio.paused);
    };
    const attemptAutoplay = () => {
      void audio.play().then(() => {
        autoplayWaitingRef.current = false;
        syncPlayingState();
      }).catch(() => {
        if (!disposed) setPlaying(false);
      });
    };
    const resumeAfterGesture = (event: Event) => {
      if (event.target instanceof Element && event.target.closest(".audio-control")) return;
      if (autoplayWaitingRef.current && audio.paused) attemptAutoplay();
    };

    audio.addEventListener("play", syncPlayingState);
    audio.addEventListener("pause", syncPlayingState);
    window.addEventListener("pointerdown", resumeAfterGesture, { passive: true });
    window.addEventListener("keydown", resumeAfterGesture);
    attemptAutoplay();

    return () => {
      disposed = true;
      audio.pause();
      audio.removeEventListener("play", syncPlayingState);
      audio.removeEventListener("pause", syncPlayingState);
      window.removeEventListener("pointerdown", resumeAfterGesture);
      window.removeEventListener("keydown", resumeAfterGesture);
    };
  }, []);

  const toggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    autoplayWaitingRef.current = false;
    if (audio.paused) {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
      return;
    }
    audio.pause();
    setPlaying(false);
  };
  const copy = language === "en" ? { play: "Play background music", pause: "Pause background music" } : { play: "播放背景音乐", pause: "暂停背景音乐" };
  return <><audio ref={audioRef} autoPlay loop preload="auto" src="/ocean-bgm.mp3" /><button className={`audio-control${playing ? " is-playing" : ""}`} type="button" onClick={toggleAudio} aria-label={playing ? copy.pause : copy.play} aria-pressed={playing}><span className="audio-wave" aria-hidden="true"><i /><i /><i /></span><span className="audio-state" aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span></button></>;
}
