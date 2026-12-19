"use client";

import { sendGAEvent } from "@next/third-parties/google";

type SocialMidiaProps = {
  spotifyUrl: string;
  instagramUrl: string;
  bandName: string;
};

function ArrowIcon() {
  return (
    <svg
      className="band-social-arrow"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

export default function SocialMidia({
  spotifyUrl,
  instagramUrl,
  bandName,
}: SocialMidiaProps) {
  function trackSocialClick(platform: "spotify" | "instagram") {
    if (!process.env.NEXT_PUBLIC_GA_ID) return;

    sendGAEvent("event", "social_media_click", {
      band_platform: `${bandName}, ${platform}`,
    });
  }

  return (
    <nav className="band-social-links" aria-label="Redes sociais da banda">
      <a
        className="band-social-link"
        href={spotifyUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackSocialClick("spotify")}
      >
        <span className="band-social-icon band-social-icon--spotify">
          <svg viewBox="5 5 14 14" aria-hidden="true" focusable="false">
            <path d="M7 9.5c3.4-1 6.8-.7 10 .9" />
            <path d="M7.7 12.2c2.8-.8 5.7-.5 8.4.8" />
            <path d="M8.3 14.8c2.3-.6 4.7-.3 6.9.7" />
          </svg>
        </span>
        <span className="band-social-label">Ouça no Spotify</span>
        <ArrowIcon />
      </a>

      <a
        className="band-social-link"
        href={instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackSocialClick("instagram")}
      >
        <span className="band-social-icon band-social-icon--instagram">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle className="band-social-dot" cx="17.5" cy="6.8" r="1" />
          </svg>
        </span>
        <span className="band-social-label">Siga no Instagram</span>
        <ArrowIcon />
      </a>
    </nav>
  );
}
