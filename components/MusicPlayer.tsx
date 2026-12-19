"use client";

import { useEffect, useRef, useState } from "react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.loop = true;
    audio.volume = 0.35;
    audio.muted = false;

    const syncPlaybackState = () => {
      setIsPlaying(!audio.paused && !audio.muted);
    };

    const play = () => {
      void audio
        .play()
        .then(syncPlaybackState)
        .catch(() => {
          audio.muted = true;
          void audio
            .play()
            .then(syncPlaybackState)
            .catch(syncPlaybackState);
        });
    };

    const unlock = (event: Event) => {
      const target = event.target;
      if (target instanceof Element && target.closest(".music-player")) {
        return;
      }

      audio.muted = false;
      if (audio.paused) {
        play();
      }
    };

    const playWhenReady = () => {
      if (audio.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) play();
    };

    if (audio.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      play();
    } else {
      audio.addEventListener("canplay", playWhenReady, { once: true });
    }

    audio.addEventListener("play", syncPlaybackState);
    audio.addEventListener("pause", syncPlaybackState);
    audio.addEventListener("volumechange", syncPlaybackState);
    document.addEventListener("pointerdown", unlock, { once: true });
    document.addEventListener("keydown", unlock, { once: true });

    return () => {
      audio.removeEventListener("canplay", playWhenReady);
      audio.removeEventListener("play", syncPlaybackState);
      audio.removeEventListener("pause", syncPlaybackState);
      audio.removeEventListener("volumechange", syncPlaybackState);
      document.removeEventListener("pointerdown", unlock);
      document.removeEventListener("keydown", unlock);
      audio.pause();
    };
  }, []);

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused && !audio.muted) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    audio.muted = false;
    void audio
      .play()
      .then(() => setIsPlaying(!audio.muted))
      .catch(() => setIsPlaying(false));
  };

  return (
    <>
      <audio
        ref={audioRef}
        preload="auto"
        autoPlay
        playsInline
      >
        <source
          src="/audio/leve-seu-lixo-daqui.mp3"
          type="audio/mpeg"
        />
        <source
          src="/audio/leve-seu-lixo-daqui.mpeg"
          type="audio/mpeg"
        />
      </audio>
      <button
        type="button"
        className="music-player"
        onClick={togglePlayback}
        aria-label={isPlaying ? "Pausar música" : "Tocar música"}
        title={isPlaying ? "Pausar música" : "Tocar música"}
      >
        {isPlaying ? (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 5h4v14H7zm6 0h4v14h-4z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </button>
    </>
  );
}
