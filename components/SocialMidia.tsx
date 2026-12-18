type SocialMidiaProps = {
  spotifyUrl: string;
  instagramUrl: string;
};

export default function SocialMidia({
  spotifyUrl,
  instagramUrl,
}: SocialMidiaProps) {
  return (
    <nav className="band-social-links" aria-label="Redes sociais da banda">
      <a
        className="band-social-link"
        href={spotifyUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M7 9.5c3.4-1 6.8-.7 10 .9" />
          <path d="M7.7 12.2c2.8-.8 5.7-.5 8.4.8" />
          <path d="M8.3 14.8c2.3-.6 4.7-.3 6.9.7" />
        </svg>
        <span>Ouça no Spotify</span>
      </a>

      <a
        className="band-social-link"
        href={instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle className="band-social-dot" cx="17.5" cy="6.8" r="1" />
        </svg>
        <span>Siga no Instagram</span>
      </a>
    </nav>
  );
}