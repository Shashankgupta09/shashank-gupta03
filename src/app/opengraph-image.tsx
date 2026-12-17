import { ImageResponse } from "next/og";

export const alt = "Shashank Gupta — AI/ML Student";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#faf8f5",
          color: "#111110",
          position: "relative",
        }}
      >
        {/* Subtle top accent bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 10,
            background: "linear-gradient(90deg, #ff6b2b 0%, #ff4a59 50%, #e62575 100%)",
          }}
        />

        {/* Top row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 999,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "linear-gradient(135deg, #ff6b2b 0%, #ff4a59 50%, #e62575 100%)",
                color: "#ffffff",
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              SG
            </div>
            <span
              style={{
                fontSize: 22,
                fontWeight: 600,
                color: "#57554f",
              }}
            >
              Portfolio · 2026
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 22px",
              borderRadius: 999,
              border: "1px solid rgba(17,17,16,0.16)",
              backgroundColor: "#f2efe9",
              fontSize: 20,
              fontWeight: 600,
              color: "#111110",
            }}
          >
            SRM IST · Kvon Tech Intern
          </div>
        </div>

        {/* Center main title */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontSize: 84,
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
              color: "#111110",
            }}
          >
            Shashank Gupta
          </div>
          <div
            style={{
              fontSize: 52,
              fontWeight: 600,
              fontStyle: "italic",
              backgroundImage: "linear-gradient(90deg, #ff6b2b 0%, #ff4a59 50%, #e62575 100%)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            AI/ML Student
          </div>
        </div>

        {/* Bottom strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(17,17,16,0.12)",
            paddingTop: 28,
            fontSize: 22,
            color: "#57554f",
          }}
        >
          <span>Python · Scikit-learn · Flask · Research</span>
          <span>github.com/Shashankgupta09</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
