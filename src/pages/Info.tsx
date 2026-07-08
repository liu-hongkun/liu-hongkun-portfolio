import { useState, useEffect } from "react";
import { Link } from "react-router";
import { siteConfig, infoPageConfig } from "@/config";

export default function Info() {
  const cfg = infoPageConfig;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (
    !cfg.title &&
    cfg.paragraphs.length === 0 &&
    cfg.contactEntries.length === 0
  ) {
    return null;
  }

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        width: "100vw",
        background: "#050505",
        color: "#f5f5f0",
        overflowX: "hidden",
      }}
    >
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
            const isActive = item === "Info";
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

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.35fr) minmax(0, 1fr)",
          gap: "64px",
          maxWidth: "1720px",
          margin: "0 auto",
          padding: "200px 48px 80px",
          boxSizing: "border-box",
          alignItems: "start",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {/* LEFT — Bio */}
        <div>
          {cfg.eyebrow && (
            <p
              style={{
                fontFamily: "system-ui, -apple-system, sans-serif",
                fontSize: "11px",
                fontWeight: 400,
                color: "#f5f5f0",
                opacity: 0.4,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                margin: "0 0 28px 0",
              }}
            >
              {cfg.eyebrow}
            </p>
          )}

          {cfg.title && (
            <h1
              style={{
                fontFamily: "'Times New Roman', serif",
                fontSize: "clamp(32px, 3.6vw, 52px)",
                fontWeight: 400,
                lineHeight: 1.08,
                letterSpacing: "-0.01em",
                margin: "0 0 40px 0",
                color: "#f5f5f0",
              }}
            >
              {cfg.title}
            </h1>
          )}

          {cfg.paragraphs.length > 0 && (
            <div
              style={{
                fontFamily: "'Times New Roman', serif",
                fontSize: "17px",
                lineHeight: 1.65,
                color: "rgba(245, 245, 240, 0.85)",
              }}
            >
              {cfg.paragraphs.map((p, i) => (
                <p key={i} style={{ margin: "0 0 18px 0" }}>
                  {p}
                </p>
              ))}
            </div>
          )}

          {/* Skills/Expertise Tags */}
          <div style={{ marginTop: "48px" }}>
            <p
              style={{
                fontFamily: "system-ui, -apple-system, sans-serif",
                fontSize: "10px",
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#f5f5f0",
                opacity: 0.35,
                margin: "0 0 16px 0",
              }}
            >
              Expertise
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {[
                "Documentary Filmmaking",
                "Visual Ethnography",
                "Media Research",
                "Communication Strategy",
                "Photography",
                "Video Editing",
                "Qualitative Methods",
                "Academic Writing",
              ].map((skill) => (
                <span
                  key={skill}
                  style={{
                    fontFamily: "system-ui, -apple-system, sans-serif",
                    fontSize: "11px",
                    color: "#f5f5f0",
                    opacity: 0.5,
                    border: "1px solid rgba(245, 245, 240, 0.12)",
                    padding: "6px 12px",
                    letterSpacing: "0.02em",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Education */}
          <div style={{ marginTop: "48px" }}>
            <p
              style={{
                fontFamily: "system-ui, -apple-system, sans-serif",
                fontSize: "10px",
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#f5f5f0",
                opacity: 0.35,
                margin: "0 0 16px 0",
              }}
            >
              Education
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div>
                <p
                  style={{
                    fontFamily: "'Times New Roman', serif",
                    fontSize: "16px",
                    color: "#f5f5f0",
                    margin: "0 0 4px 0",
                  }}
                >
                  Bachelor of Communication Studies (Hons)
                </p>
                <p
                  style={{
                    fontFamily: "system-ui, -apple-system, sans-serif",
                    fontSize: "12px",
                    color: "rgba(245, 245, 240, 0.45)",
                    margin: 0,
                  }}
                >
                  Nanyang Technological University, Singapore · 2021—2025
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — Contact */}
        {(cfg.contactLabel ||
          cfg.contactEntries.length > 0 ||
          siteConfig.copyright) && (
          <div
            style={{
              alignSelf: "center",
            }}
          >
            {cfg.contactLabel && (
              <p
                style={{
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  fontSize: "11px",
                  fontWeight: 400,
                  color: "#f5f5f0",
                  opacity: 0.4,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  margin: "0 0 24px 0",
                }}
              >
                {cfg.contactLabel}
              </p>
            )}

            {cfg.contactEntries.length > 0 && (
              <dl
                style={{
                  display: "grid",
                  gridTemplateColumns: "130px 1fr",
                  rowGap: "14px",
                  columnGap: "20px",
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  fontSize: "15px",
                  margin: 0,
                  color: "#f5f5f0",
                }}
              >
                {cfg.contactEntries.map((entry, i) => (
                  <ContactRow key={i} entry={entry} />
                ))}
              </dl>
            )}

            {/* Social Links Section */}
            <div style={{ marginTop: "48px" }}>
              <p
                style={{
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  fontSize: "10px",
                  fontWeight: 500,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#f5f5f0",
                  opacity: 0.35,
                  margin: "0 0 16px 0",
                }}
              >
                Social
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {[
                  { label: "Instagram", href: "https://instagram.com/liuhongkun.stills" },
                  { label: "Vimeo", href: "https://vimeo.com/liuhongkun" },
                  { label: "LinkedIn", href: "https://linkedin.com/in/liuhongkun" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      fontFamily: "system-ui, -apple-system, sans-serif",
                      fontSize: "14px",
                      color: "#f5f5f0",
                      opacity: 0.6,
                      textDecoration: "none",
                      transition: "opacity 0.2s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.6")}
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>

            {siteConfig.copyright && (
              <div
                style={{
                  marginTop: "48px",
                  paddingTop: "24px",
                  borderTop: "1px solid rgba(245, 245, 240, 0.08)",
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  fontSize: "12px",
                  color: "#f5f5f0",
                  opacity: 0.3,
                  letterSpacing: "0.02em",
                }}
              >
                {siteConfig.copyright}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          position: "fixed",
          bottom: "24px",
          left: "50%",
          transform: "translateX(-50%)",
          fontFamily: "system-ui, -apple-system, sans-serif",
          fontSize: "11px",
          color: "#f5f5f0",
          opacity: 0.2,
          letterSpacing: "0.05em",
          pointerEvents: "none",
        }}
      >
        Scroll to read
      </div>
    </div>
  );
}

function ContactRow({
  entry,
}: {
  entry: { label: string; value: string; href?: string };
}) {
  const valueLines = entry.value.split("\n");
  const content =
    valueLines.length > 1
      ? valueLines.map((line, i) => (
          <span key={i}>
            {line}
            {i < valueLines.length - 1 && <br />}
          </span>
        ))
      : entry.value;

  return (
    <>
      <dt style={{ opacity: 0.4, fontSize: "13px" }}>{entry.label}</dt>
      <dd
        style={{
          margin: 0,
          lineHeight: valueLines.length > 1 ? 1.6 : 1.4,
          fontSize: "14px",
        }}
      >
        {entry.href ? (
          <a
            href={entry.href}
            target={entry.href.startsWith("http") ? "_blank" : undefined}
            rel={entry.href.startsWith("http") ? "noreferrer" : undefined}
            style={{
              color: "#f5f5f0",
              textDecoration: "underline",
              textUnderlineOffset: "3px",
              opacity: 0.8,
              transition: "opacity 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.8")}
          >
            {content}
          </a>
        ) : (
          <span style={{ opacity: 0.6 }}>{content}</span>
        )}
      </dd>
    </>
  );
}
