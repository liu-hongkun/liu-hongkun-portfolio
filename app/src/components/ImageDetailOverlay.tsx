import { useEffect } from "react";
import type { ImageItem } from "@/config";
import { overlayConfig } from "@/config";

interface Props {
  image: ImageItem | null;
  onClose: () => void;
}

export default function ImageDetailOverlay({ image, onClose }: Props) {
  useEffect(() => {
    if (!image) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [image, onClose]);

  const open = !!image;

  const eyebrow =
    image && image.category
      ? overlayConfig.frameDetailLabel
        ? `${image.category} \u2014 ${overlayConfig.frameDetailLabel}`
        : image.category
      : "";

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(5, 5, 5, 0.96)",
        backdropFilter: "blur(8px)",
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "64px",
        opacity: open ? 1 : 0,
        pointerEvents: open ? "auto" : "none",
        transition: "opacity 0.35s ease",
      }}
    >
      {image && (
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.4fr) minmax(320px, 0.9fr)",
            gap: "56px",
            maxWidth: "1520px",
            width: "100%",
            maxHeight: "100%",
            alignItems: "center",
            transform: open ? "scale(1)" : "scale(0.98)",
            transition: "transform 0.35s ease",
          }}
        >
          {/* Image */}
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              maxHeight: "calc(100vh - 128px)",
            }}
          >
            <img
              src={image.src}
              alt={image.title}
              style={{
                display: "block",
                maxWidth: "100%",
                maxHeight: "calc(100vh - 128px)",
                objectFit: "contain",
                boxShadow: "0 40px 100px rgba(0,0,0,0.7)",
              }}
            />
          </div>

          {/* Text panel */}
          <div
            style={{
              color: "#f5f5f0",
              fontFamily: "system-ui, -apple-system, sans-serif",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
              maxHeight: "calc(100vh - 128px)",
              overflow: "auto",
            }}
          >
            {eyebrow && (
              <p
                style={{
                  fontSize: "11px",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  opacity: 0.5,
                  margin: 0,
                  color: "#f5f5f0",
                }}
              >
                {eyebrow}
              </p>
            )}

            {image.title && (
              <h2
                style={{
                  fontFamily: "'Times New Roman', serif",
                  fontSize: "clamp(28px, 2.6vw, 40px)",
                  fontWeight: 400,
                  lineHeight: 1.15,
                  letterSpacing: "-0.01em",
                  margin: 0,
                  color: "#f5f5f0",
                }}
              >
                {image.title}
              </h2>
            )}

            {image.description && (
              <p
                style={{
                  fontFamily: "'Times New Roman', serif",
                  fontSize: "18px",
                  lineHeight: 1.65,
                  color: "rgba(245, 245, 240, 0.8)",
                  margin: 0,
                }}
              >
                {image.description}
              </p>
            )}

            {(overlayConfig.fileLabel || overlayConfig.seriesLabel) && (
              <div
                style={{
                  marginTop: "8px",
                  paddingTop: "20px",
                  borderTop: "1px solid rgba(245, 245, 240, 0.12)",
                  display: "grid",
                  gridTemplateColumns: "110px 1fr",
                  rowGap: "8px",
                  fontSize: "13px",
                  opacity: 0.6,
                  color: "#f5f5f0",
                }}
              >
                {overlayConfig.fileLabel && (
                  <>
                    <span style={{ opacity: 0.6, fontFamily: "'JetBrains Mono', monospace", fontSize: "11px" }}>
                      {overlayConfig.fileLabel}
                    </span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px" }}>
                      {image.src.split("/").pop()}
                    </span>
                  </>
                )}
                {overlayConfig.seriesLabel && (
                  <>
                    <span style={{ opacity: 0.6, fontFamily: "'JetBrains Mono', monospace", fontSize: "11px" }}>
                      {overlayConfig.seriesLabel}
                    </span>
                    <span>{image.title.split(" — ")[0]}</span>
                  </>
                )}
              </div>
            )}

            {overlayConfig.closeLabel && (
              <button
                onClick={onClose}
                style={{
                  alignSelf: "flex-start",
                  marginTop: "16px",
                  background: "transparent",
                  color: "#f5f5f0",
                  border: "1px solid rgba(245, 245, 240, 0.25)",
                  padding: "10px 22px",
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  fontSize: "13px",
                  letterSpacing: "0.04em",
                  cursor: "none",
                  transition: "background 0.2s ease, border-color 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(245, 245, 240, 0.08)";
                  e.currentTarget.style.borderColor = "rgba(245, 245, 240, 0.5)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.borderColor = "rgba(245, 245, 240, 0.25)";
                }}
              >
                {overlayConfig.closeLabel}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Close X */}
      <button
        onClick={onClose}
        aria-label="Close"
        style={{
          position: "fixed",
          top: "24px",
          right: "32px",
          background: "transparent",
          border: "none",
          color: "#f5f5f0",
          fontSize: "28px",
          lineHeight: 1,
          cursor: "none",
          padding: "8px 12px",
          opacity: 0.6,
          transition: "opacity 0.2s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.6")}
      >
        ×
      </button>
    </div>
  );
}
