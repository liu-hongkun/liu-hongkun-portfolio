import { useState, useEffect } from "react";
import { Link } from "react-router";
import { siteConfig, researchPapers } from "@/config";
import { asset } from "@/lib/utils";
import { ArrowUpRight, Download, BookOpen } from "lucide-react";

export default function Research() {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div style={{ background: "#ffffff", color: "#000000", minHeight: "100vh" }}>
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
          background: scrolled ? "rgba(255, 255, 255, 0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(8px)" : "none",
        }}
      >
        <Link
          to="/"
          style={{
            fontFamily: "'Times New Roman', serif",
            fontSize: "18px",
            fontWeight: 400,
            color: "#000000",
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
            const isActive = item === "Research";
            return (
              <Link
                key={item}
                to={path}
                style={{
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  fontSize: "14px",
                  fontWeight: 400,
                  color: isActive ? "#000000" : "rgba(0, 0, 0, 0.4)",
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

      {/* Hero */}
      <section style={{ padding: "160px 32px 80px", maxWidth: "1400px", margin: "0 auto" }}>
        <p
          style={{
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontSize: "11px",
            fontWeight: 400,
            color: "#000000",
            opacity: 0.4,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            margin: "0 0 20px 0",
          }}
        >
          02 — Academic Research
        </p>
        <h1
          style={{
            fontFamily: "'Times New Roman', serif",
            fontSize: "clamp(36px, 4vw, 64px)",
            fontWeight: 400,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            margin: "0 0 24px 0",
            color: "#000000",
          }}
        >
          The Symposium
        </h1>
        <p
          style={{
            fontFamily: "'Times New Roman', serif",
            fontSize: "18px",
            lineHeight: 1.65,
            color: "#666666",
            margin: 0,
            maxWidth: "600px",
          }}
        >
          Research papers and scholarly inquiry at the intersection of communication theory, 
          visual culture, and Southeast Asian media studies.
        </p>
      </section>

      {/* Research Image Banner */}
      <section style={{ padding: "0 32px 80px", maxWidth: "1400px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "2px" }}>
          <img
            src={asset("/images/research-01.jpg")}
            alt="Research workspace"
            style={{
              width: "100%",
              height: "300px",
              objectFit: "cover",
              display: "block",
            }}
          />
          <img
            src={asset("/images/research-02.jpg")}
            alt="Focus group session"
            style={{
              width: "100%",
              height: "300px",
              objectFit: "cover",
              display: "block",
            }}
          />
        </div>
      </section>

      {/* Research Table */}
      <section style={{ padding: "0 32px 120px", maxWidth: "1400px", margin: "0 auto" }}>
        {/* Table Header */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "60px 1fr 100px 180px 100px 50px",
            gap: "16px",
            padding: "16px 0",
            borderBottom: "1px solid #e5e5e5",
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#000000",
            opacity: 0.35,
          }}
        >
          <span>Index</span>
          <span>Title</span>
          <span>Year</span>
          <span>Focus Area</span>
          <span>Status</span>
          <span></span>
        </div>

        {/* Table Rows */}
        {researchPapers.map((paper) => {
          const isHovered = hoveredRow === paper.id;
          const isExpanded = expandedRow === paper.id;

          return (
            <div key={paper.id}>
              <div
                onClick={() => setExpandedRow(isExpanded ? null : paper.id)}
                onMouseEnter={() => setHoveredRow(paper.id)}
                onMouseLeave={() => setHoveredRow(null)}
                style={{
                  display: "grid",
                  gridTemplateColumns: "60px 1fr 100px 180px 100px 50px",
                  gap: "16px",
                  padding: "24px 0",
                  borderBottom: "1px solid #e5e5e5",
                  cursor: "none",
                  transition: "background 0.2s ease",
                  background: isHovered ? "#f5f5f5" : "transparent",
                  alignItems: "start",
                }}
              >
                {/* Index */}
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "13px",
                    color: "#000000",
                    opacity: 0.3,
                    paddingTop: "2px",
                  }}
                >
                  {paper.index}
                </span>

                {/* Title */}
                <div>
                  <h3
                    style={{
                      fontFamily: "'Times New Roman', serif",
                      fontSize: "17px",
                      fontWeight: 400,
                      lineHeight: 1.4,
                      color: "#000000",
                      margin: 0,
                    }}
                  >
                    {paper.title}
                  </h3>
                </div>

                {/* Year */}
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "12px",
                    color: "#000000",
                    opacity: 0.45,
                    paddingTop: "4px",
                  }}
                >
                  {paper.year}
                </span>

                {/* Focus Area */}
                <span
                  style={{
                    fontFamily: "system-ui, -apple-system, sans-serif",
                    fontSize: "12px",
                    color: "#000000",
                    opacity: 0.55,
                    paddingTop: "4px",
                  }}
                >
                  {paper.focusArea}
                </span>

                {/* Status */}
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "11px",
                    color: paper.status === "Published" ? "#2d7d46" : paper.status === "Presented" ? "#8b6914" : "#666666",
                    paddingTop: "4px",
                    letterSpacing: "0.02em",
                  }}
                >
                  {paper.status}
                </span>

                {/* Action */}
                <div style={{ paddingTop: "2px", display: "flex", justifyContent: "flex-end" }}>
                  {isHovered ? (
                    <ArrowUpRight size={16} color="#000000" opacity={0.4} />
                  ) : (
                    <BookOpen size={14} color="#000000" opacity={0.2} />
                  )}
                </div>
              </div>

              {/* Expanded Abstract */}
              {isExpanded && (
                <div
                  style={{
                    padding: "32px 0 32px 76px",
                    borderBottom: "1px solid #e5e5e5",
                    animation: "fadeIn 0.3s ease",
                  }}
                >
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px" }}>
                    <div>
                      <p
                        style={{
                          fontFamily: "system-ui, -apple-system, sans-serif",
                          fontSize: "10px",
                          fontWeight: 500,
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                          color: "#000000",
                          opacity: 0.35,
                          margin: "0 0 12px 0",
                        }}
                      >
                        Abstract
                      </p>
                      <p
                        style={{
                          fontFamily: "'Times New Roman', serif",
                          fontSize: "15px",
                          lineHeight: 1.65,
                          color: "#444444",
                          margin: 0,
                        }}
                      >
                        {paper.abstract}
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          fontFamily: "system-ui, -apple-system, sans-serif",
                          fontSize: "10px",
                          fontWeight: 500,
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                          color: "#000000",
                          opacity: 0.35,
                          margin: "0 0 12px 0",
                        }}
                      >
                        Methodology
                      </p>
                      <p
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "12px",
                          lineHeight: 1.6,
                          color: "#666666",
                          margin: 0,
                        }}
                      >
                        {paper.methodology}
                      </p>
                      <button
                        style={{
                          marginTop: "24px",
                          background: "transparent",
                          color: "#000000",
                          border: "1px solid #e5e5e5",
                          padding: "8px 16px",
                          fontFamily: "system-ui, -apple-system, sans-serif",
                          fontSize: "11px",
                          letterSpacing: "0.06em",
                          textTransform: "uppercase",
                          cursor: "none",
                          transition: "all 0.2s ease",
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = "#f5f5f5";
                          e.currentTarget.style.borderColor = "#cccccc";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "transparent";
                          e.currentTarget.style.borderColor = "#e5e5e5";
                        }}
                      >
                        <Download size={12} />
                        Download PDF
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Stats Section */}
      <section
        style={{
          padding: "80px 32px",
          borderTop: "1px solid #e5e5e5",
          maxWidth: "1400px",
          margin: "0 auto",
        }}
      >
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "32px" }}>
          {[
            { label: "Papers", value: researchPapers.length.toString() },
            { label: "Published", value: researchPapers.filter((p) => p.status === "Published").length.toString() },
            { label: "Focus Areas", value: "5" },
            { label: "Years Active", value: "2023—2025" },
          ].map((stat) => (
            <div key={stat.label}>
              <p
                style={{
                  fontFamily: "'Times New Roman', serif",
                  fontSize: "clamp(32px, 3vw, 48px)",
                  fontWeight: 400,
                  lineHeight: 1,
                  letterSpacing: "-0.02em",
                  margin: "0 0 8px 0",
                  color: "#000000",
                }}
              >
                {stat.value}
              </p>
              <p
                style={{
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  fontSize: "11px",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#000000",
                  opacity: 0.35,
                  margin: 0,
                }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          padding: "40px 32px",
          borderTop: "1px solid #e5e5e5",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          maxWidth: "1400px",
          margin: "0 auto",
        }}
      >
        <p
          style={{
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontSize: "12px",
            color: "#000000",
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
            color: "#000000",
            opacity: 0.2,
            margin: 0,
            letterSpacing: "0.05em",
          }}
        >
          {researchPapers.length} papers indexed
        </p>
      </footer>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
