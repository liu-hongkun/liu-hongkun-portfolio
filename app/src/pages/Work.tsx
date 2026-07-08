import { useState, useEffect, useRef } from "react";
import { Link } from "react-router";
import { siteConfig, videoProjects } from "@/config";
import CinemaVault from "@/components/cinema-vault/CinemaVault";
import { Play, Clock, Calendar, User, ArrowUpRight } from "lucide-react";

export default function Work() {
  const [showVault, setShowVault] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const thesis = videoProjects.find((p) => p.isThesis);
  const otherProjects = videoProjects.filter((p) => !p.isThesis);

  return (
    <div style={{ background: "#050505", color: "#f5f5f0", minHeight: "100vh" }}>
      {/* Navigation Bar */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "24px 32px",
          transition: "background 0.3s ease",
          background: scrolled ? "rgba(5, 5, 5, 0.9)" : "transparent",
          backdropFilter: scrolled ? "blur(8px)" : "none",
        }}
      >
        <Link
          to="/"
          style={{
            fontFamily: "'Times New Roman', serif",
            fontSize: "18px",
            fontWeight: 400,
            color: "#f5f5f0",
            letterSpacing: "0.05em",
            textDecoration: "none",
            transition: "opacity 0.3s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.6")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          {siteConfig.brandName}
        </Link>

        <div style={{ display: "flex", gap: "28px", alignItems: "center" }}>
          {["Work", "Research", "Info"].map((item) => {
            const path = item === "Work" ? "/work" : item === "Research" ? "/research" : "/info";
            const isActive = item === "Work";
            return (
              <Link
                key={item}
                to={path}
                style={{
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  fontSize: "14px",
                  fontWeight: 400,
                  color: isActive ? "#f5f5f0" : "rgba(245, 245, 240, 0.5)",
                  textDecoration: "none",
                  transition: "opacity 0.3s ease, color 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = "0.7";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = "1";
                }}
              >
                {item}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Hero — Cinema Vault */}
      <section
        ref={heroRef}
        style={{
          position: "relative",
          width: "100%",
          height: "100vh",
          overflow: "hidden",
        }}
      >
        {showVault && thesis?.videoSrc ? (
          <CinemaVault videoSrc={thesis.videoSrc} />
        ) : (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "#050505",
            }}
          >
            {/* Thumbnail background */}
            <img
              src={thesis?.thumbnail}
              alt={thesis?.title}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: 0.4,
                filter: "grayscale(30%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to bottom, rgba(5,5,5,0.3) 0%, rgba(5,5,5,0.7) 70%, rgba(5,5,5,1) 100%)",
              }}
            />
          </div>
        )}

        {/* HUD Interface */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 10,
            pointerEvents: "none",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "100px 32px 40px",
          }}
        >
          {/* Top HUD */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <p
                style={{
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  fontSize: "11px",
                  fontWeight: 400,
                  color: "#f5f5f0",
                  opacity: 0.5,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  margin: 0,
                }}
              >
                Thesis Documentary
              </p>
              <h1
                style={{
                  fontFamily: "'Times New Roman', serif",
                  fontSize: "clamp(42px, 5vw, 72px)",
                  fontWeight: 400,
                  lineHeight: 1.05,
                  letterSpacing: "-0.02em",
                  margin: "12px 0 0 0",
                  color: "#f5f5f0",
                }}
              >
                {thesis?.title}
              </h1>
            </div>
            <div style={{ textAlign: "right" }}>
              <p
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "11px",
                  color: "#f5f5f0",
                  opacity: 0.4,
                  margin: 0,
                  letterSpacing: "0.05em",
                }}
              >
                Playback Mode: Archival
              </p>
              <p
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "11px",
                  color: "#f5f5f0",
                  opacity: 0.3,
                  margin: "6px 0 0 0",
                }}
              >
                2025 / 28 min
              </p>
            </div>
          </div>

          {/* Center Play Button */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flex: 1,
            }}
          >
            {!showVault && (
              <button
                onClick={() => setShowVault(true)}
                style={{
                  pointerEvents: "auto",
                  background: "transparent",
                  border: "1px solid rgba(245, 245, 240, 0.3)",
                  color: "#f5f5f0",
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "none",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(245, 245, 240, 0.1)";
                  e.currentTarget.style.borderColor = "rgba(245, 245, 240, 0.6)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.borderColor = "rgba(245, 245, 240, 0.3)";
                }}
              >
                <Play size={28} fill="#f5f5f0" />
              </button>
            )}
          </div>

          {/* Bottom HUD */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                marginBottom: "16px",
              }}
            >
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "10px",
                  color: "#f5f5f0",
                  opacity: 0.3,
                }}
              >
                00:00
              </span>
              <div
                style={{
                  flex: 1,
                  height: "1px",
                  background: "rgba(245, 245, 240, 0.15)",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    height: "100%",
                    width: "0%",
                    background: "rgba(245, 245, 240, 0.5)",
                    transition: "width 0.3s ease",
                  }}
                />
              </div>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "10px",
                  color: "#f5f5f0",
                  opacity: 0.3,
                }}
              >
                28:00
              </span>
            </div>
            <p
              style={{
                fontFamily: "'Times New Roman', serif",
                fontSize: "15px",
                lineHeight: 1.6,
                color: "rgba(245, 245, 240, 0.6)",
                maxWidth: "600px",
                margin: 0,
                fontStyle: "italic",
              }}
            >
              {thesis?.description.slice(0, 120)}...
            </p>
          </div>
        </div>
      </section>

      {/* Other Projects Section */}
      <section style={{ padding: "120px 32px", maxWidth: "1400px", margin: "0 auto" }}>
        <div style={{ marginBottom: "80px" }}>
          <p
            style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: "11px",
              fontWeight: 400,
              color: "#f5f5f0",
              opacity: 0.4,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              margin: "0 0 20px 0",
            }}
          >
            Additional Work
          </p>
          <h2
            style={{
              fontFamily: "'Times New Roman', serif",
              fontSize: "clamp(32px, 3.6vw, 52px)",
              fontWeight: 400,
              lineHeight: 1.08,
              letterSpacing: "-0.01em",
              margin: 0,
              color: "#f5f5f0",
            }}
          >
            Selected projects
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
          {otherProjects.map((project) => (
            <div
              key={project.id}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "48px",
                padding: "48px 0",
                borderTop: "1px solid rgba(245, 245, 240, 0.08)",
                transition: "background 0.3s ease",
                cursor: "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(245, 245, 240, 0.02)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              {/* Left — Image */}
              <div style={{ position: "relative", overflow: "hidden" }}>
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  style={{
                    width: "100%",
                    aspectRatio: "16/9",
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 0.6s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.03)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                />
              </div>

              {/* Right — Info */}
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div style={{ display: "flex", gap: "24px", marginBottom: "20px", flexWrap: "wrap" }}>
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "11px",
                      color: "#f5f5f0",
                      opacity: 0.35,
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <Calendar size={12} />
                    {project.year}
                  </span>
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "11px",
                      color: "#f5f5f0",
                      opacity: 0.35,
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <Clock size={12} />
                    {project.duration}
                  </span>
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "11px",
                      color: "#f5f5f0",
                      opacity: 0.35,
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <User size={12} />
                    {project.role}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: "'Times New Roman', serif",
                    fontSize: "clamp(24px, 2.2vw, 36px)",
                    fontWeight: 400,
                    lineHeight: 1.1,
                    letterSpacing: "-0.01em",
                    margin: "0 0 8px 0",
                    color: "#f5f5f0",
                  }}
                >
                  {project.title}
                </h3>

                <p
                  style={{
                    fontFamily: "system-ui, -apple-system, sans-serif",
                    fontSize: "11px",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#f5f5f0",
                    opacity: 0.4,
                    margin: "0 0 20px 0",
                  }}
                >
                  {project.subtitle}
                </p>

                <p
                  style={{
                    fontFamily: "'Times New Roman', serif",
                    fontSize: "16px",
                    lineHeight: 1.65,
                    color: "rgba(245, 245, 240, 0.65)",
                    margin: "0 0 24px 0",
                    maxWidth: "480px",
                  }}
                >
                  {project.description}
                </p>

                <button
                  style={{
                    alignSelf: "flex-start",
                    background: "transparent",
                    color: "#f5f5f0",
                    border: "1px solid rgba(245, 245, 240, 0.2)",
                    padding: "10px 20px",
                    fontFamily: "system-ui, -apple-system, sans-serif",
                    fontSize: "12px",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    cursor: "none",
                    transition: "all 0.2s ease",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(245, 245, 240, 0.08)";
                    e.currentTarget.style.borderColor = "rgba(245, 245, 240, 0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.borderColor = "rgba(245, 245, 240, 0.2)";
                  }}
                >
                  View Project
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          padding: "40px 32px",
          borderTop: "1px solid rgba(245, 245, 240, 0.06)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <p
          style={{
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontSize: "12px",
            color: "#f5f5f0",
            opacity: 0.3,
            margin: 0,
          }}
        >
          {siteConfig.copyright}
        </p>
        <p
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "10px",
            color: "#f5f5f0",
            opacity: 0.2,
            margin: 0,
            letterSpacing: "0.05em",
          }}
        >
          {videoProjects.length} projects
        </p>
      </footer>
    </div>
  );
}
