type Props = {
  label: string;
  hint?: string;
  /** Quando tiver a imagem, coloque em /public/images e passe o caminho aqui. */
  src?: string;
  alt?: string;
  ratio?: string; // ex.: "4 / 3"
  alternate?: boolean;
};

export default function ImagePlaceholder({
  label,
  hint,
  src,
  alt = "",
  ratio = "4 / 3",
  alternate = false,
}: Props) {
  return (
    <div className={`photo-frame${alternate ? " alt" : ""}`}>
      <div className="ph" style={{ aspectRatio: ratio }} role={src ? undefined : "img"} aria-label={src ? undefined : `Espaço reservado: ${label}`}>
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={alt} loading="lazy" />
        ) : (
          <div className="ph-inner">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <circle cx="9" cy="10" r="1.8" />
              <path d="m21 16-5-5-8 9" />
            </svg>
            <span>{label}</span>
            {hint && <small>{hint}</small>}
          </div>
        )}
      </div>
    </div>
  );
}
