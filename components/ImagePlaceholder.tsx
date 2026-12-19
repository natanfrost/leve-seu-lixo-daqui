"use client";

import { useRef, useState } from "react";

type Props = {
  label: string;
  hint?: string;
  /** Quando tiver a imagem, coloque em /public/images e passe o caminho aqui. */
  src?: string;
  alt?: string;
  ratio?: string; // ex.: "4 / 3"
  alternate?: boolean;
  zoomOnHover?: boolean;
};

export default function ImagePlaceholder({
  label,
  hint,
  src,
  alt = "",
  ratio = "4 / 3",
  alternate = false,
  zoomOnHover = false,
}: Props) {
  const [previewPosition, setPreviewPosition] = useState({ left: 0, top: 0 });
  const [showPreview, setShowPreview] = useState(false);
  const [previewScale, setPreviewScale] = useState(1);
  const pinchDistance = useRef<number | null>(null);
  const pinchStartScale = useRef(1);

  const touchDistance = (touches: React.TouchList) =>
    Math.hypot(
      touches[0].clientX - touches[1].clientX,
      touches[0].clientY - touches[1].clientY,
    );

  const positionPreview = (target: HTMLDivElement) => {
    if (!zoomOnHover) return;

    const sourceRect = target.getBoundingClientRect();
    const previewWidth = Math.min(760, window.innerWidth * 0.72);
    const previewHeight = Math.min(560, window.innerHeight * 0.72);
    let left = sourceRect.right + 24;

    if (left + previewWidth > window.innerWidth - 12) {
      left = sourceRect.left - previewWidth - 24;
    }
    if (left < 12) {
      left = (window.innerWidth - previewWidth) / 2;
    }

    const preferredTop = sourceRect.top + sourceRect.height / 2 - previewHeight / 2;
    const top = Math.max(
      12,
      Math.min(window.innerHeight - previewHeight - 12, preferredTop),
    );

    setPreviewPosition({ left, top });
  };

  return (
    <>
      <div className={`photo-frame${alternate ? " alt" : ""}`}>
        <div
          className={`ph${zoomOnHover ? " zoom-on-hover" : ""}`}
          style={{ aspectRatio: ratio }}
          role={src ? undefined : "img"}
          aria-label={src ? undefined : `Espaço reservado: ${label}`}
          onMouseEnter={(event) => {
            if (zoomOnHover && src) {
              positionPreview(event.currentTarget);
              setShowPreview(true);
            }
          }}
          onMouseLeave={() => setShowPreview(false)}
          onClick={() => {
            if (zoomOnHover && src) {
              setPreviewScale(1);
              setShowPreview((visible) => !visible);
            }
          }}
        >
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
      {zoomOnHover && src && showPreview && (
        <div
          className="image-hover-preview"
          style={{ left: previewPosition.left, top: previewPosition.top }}
          aria-hidden="true"
        >
          <button
            type="button"
            className="image-hover-preview-close"
            onClick={() => {
              setPreviewScale(1);
              setShowPreview(false);
            }}
            aria-label="Fechar prévia"
          >
            ×
          </button>
          <div className="image-hover-preview-label">{label}</div>
          <div
            className="image-hover-preview-body"
            onTouchStart={(event) => {
              if (event.touches.length === 2) {
                pinchDistance.current = touchDistance(event.touches);
                pinchStartScale.current = previewScale;
              }
            }}
            onTouchMove={(event) => {
              if (event.touches.length !== 2 || pinchDistance.current === null) return;
              event.preventDefault();
              const distance = touchDistance(event.touches);
              const nextScale = pinchStartScale.current * (distance / pinchDistance.current);
              setPreviewScale(Math.max(1, Math.min(4, nextScale)));
            }}
            onTouchEnd={() => {
              pinchDistance.current = null;
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt=""
              style={{ transform: `scale(${previewScale})` }}
            />
          </div>
        </div>
      )}
    </>
  );
}
