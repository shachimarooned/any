import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";

const BINS = [
  { color: "#2e7d32", label: "ORGANIC", emoji: "🌿" },
  { color: "#f9a825", label: "RECYCLE", emoji: "♻️" },
  { color: "#1565c0", label: "GENERAL", emoji: "🗑️" },
  { color: "#c62828", label: "DANGEROUS", emoji: "⚠️" },
];

export const WasteSorting: React.FC = () => {
  const frame = useCurrentFrame();

  const titleFade = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        background: "#b8c9b0",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 50px",
        gap: 50,
      }}
    >
      <div
        style={{
          fontSize: 76,
          fontWeight: 900,
          color: "#1a2e1a",
          fontFamily: "sans-serif",
          letterSpacing: 4,
          opacity: titleFade,
        }}
      >
        WASTE SORTING
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 36,
          justifyContent: "center",
          width: "100%",
        }}
      >
        {BINS.map(({ color, label, emoji }, i) => {
          const delay = i * 12;
          const scale = interpolate(frame, [delay, delay + 22], [0, 1], {
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.back(1.4)),
          });

          return (
            <div
              key={label}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                width: "43%",
                transform: `scale(${scale})`,
              }}
            >
              <div
                style={{
                  width: 180,
                  height: 210,
                  background: color,
                  borderRadius: "8px 8px 24px 24px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 90,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
                  position: "relative",
                }}
              >
                {emoji}
                <div
                  style={{
                    position: "absolute",
                    top: -18,
                    left: -12,
                    right: -12,
                    height: 22,
                    background: color,
                    borderRadius: 6,
                    filter: "brightness(0.75)",
                  }}
                />
              </div>
              <div
                style={{
                  marginTop: 18,
                  fontSize: 26,
                  fontWeight: 900,
                  color: "#1a2e1a",
                  fontFamily: "sans-serif",
                  letterSpacing: 2,
                }}
              >
                {label}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
