import { useEffect, useRef, useState, useCallback } from "react";
import { Link, useNavigate } from "react-router";
import VortexGallery from "@/lib/VortexGallery";
import Lenis from "lenis";
import {
  siteConfig,
  galleryConfig,
} from "@/config";
import ImageDetailOverlay from "@/components/ImageDetailOverlay";

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const vortexRef = useRef<VortexGallery | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const navigate = useNavigate();

  const images = galleryConfig.images;
  const hasImages = images.length > 0;

  useEffect(() => {
    if (!canvasRef.current || !hasImages) return;

    const vortex = new VortexGallery(
      canvasRef.current,
      images.map((i) => i.src)
    );
    vortexRef.current = vortex;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      vortex.destroy();
      lenis.destroy();
    };
  }, [hasImages, images]);

  useEffect(() => {
    vortexRef.current?.setPaused(selectedIdx !== null);
  }, [selectedIdx]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const vortex = vortexRef.current;
    const canvas = canvasRef.current;
    if (!vortex || !canvas) return;
    const idx = vortex.pickAtScreen(
      e.clientX,
      e.clientY,
      canvas.getBoundingClientRect()
    );
    if (idx !== null) {
      setSelectedIdx(idx);
    }
  };

  const handleNavClick = useCallback((path: string) => {
    navigate(path);
  }, [navigate]);

  if (!hasImages) return null;

  const navItems = [
    { label: "Work", path: "/work" },
    { label: "Research", path: "/research" },
    { label: "Info", path: "/info" },
  ];

  return (
    <div
      style={{
        position: "relative",
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        background: "#050505",
      }}
    >
      {/* WebGL Canvas */}
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 1,
          cursor: "none",
        }}
      />

      {/* UI Overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 10,
          pointerEvents: "none",
        }}
      >
        {/* Top-left Logo */}
        {siteConfig.brandName && (
          <Link
            to="/"
            style={{
              position: "absolute",
              top: "24px",
              left: "32px",
              fontFamily: "'Times New Roman', serif",
              fontSize: "18px",
              fontWeight: 400,
              color: "#f5f5f0",
              letterSpacing: "0.05em",
              pointerEvents: "auto",
              cursor: "none",
              textDecoration: "none",
              transition: "opacity 0.3s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.6")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            {siteConfig.brandName}
          </Link>
        )}

        {/* Top-right Navigation */}
        <nav
          style={{
            position: "absolute",
            top: "24px",
            right: "32px",
            display: "flex",
            gap: "28px",
            pointerEvents: "auto",
          }}
        >
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => handleNavClick(item.path)}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = "0.6";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = "1";
              }}
              style={{
                fontFamily: "system-ui, -apple-system, sans-serif",
                fontSize: "14px",
                fontWeight: 400,
                color: "#f5f5f0",
                textDecoration: "none",
                background: "none",
                border: "none",
                cursor: "none",
                transition: "opacity 0.3s ease",
                padding: 0,
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Section Label — Bottom Left */}
        <div
          style={{
            position: "absolute",
            bottom: "24px",
            left: "32px",
          }}
        >
          <p
            style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: "11px",
              fontWeight: 400,
              color: "#f5f5f0",
              opacity: 0.4,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              margin: 0,
            }}
          >
            03 — Photography
          </p>
          <p
            style={{
              fontFamily: "'Times New Roman', serif",
              fontSize: "13px",
              color: "#f5f5f0",
              opacity: 0.3,
              margin: "6px 0 0 0",
              fontStyle: "italic",
            }}
          >
            Scroll to explore the vortex
          </p>
        </div>

        {/* Copyright — Bottom Center */}
        {siteConfig.copyright && (
          <div
            style={{
              position: "absolute",
              bottom: "20px",
              left: "50%",
              transform: "translateX(-50%)",
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: "12px",
              fontWeight: 400,
              color: "#f5f5f0",
              opacity: 0.3,
              letterSpacing: "0.02em",
            }}
          >
            {siteConfig.copyright}
          </div>
        )}

        {/* Index Label — Bottom Right */}
        <div
          style={{
            position: "absolute",
            bottom: "24px",
            right: "32px",
            textAlign: "right",
          }}
        >
          <p
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "11px",
              color: "#f5f5f0",
              opacity: 0.3,
              margin: 0,
              letterSpacing: "0.05em",
            }}
          >
            {images.length} frames
          </p>
        </div>
      </div>

      <ImageDetailOverlay
        image={selectedIdx !== null ? images[selectedIdx] : null}
        onClose={() => setSelectedIdx(null)}
      />
    </div>
  );
}
