import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";

// Placeholder — replace content once user shares photo 12
export const ThirdSlide: React.FC = () => {
  const frame = useCurrentFrame();

  const fade = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const iconScale = interpolate(frame, [10, 35], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #1b5e20 0%, #2e7d32 55%, #1b5e20 100%)",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 70px",
        opacity: fade,
      }}
    >
      <div style={{ fontSize: 110, transform: `scale(${iconScale})`, marginBottom: 40 }}>
        ♻️
      </div>
      <div
        style={{
          fontSize: 52,
          fontWeight: 900,
          color: "white",
          textAlign: "center",
          fontFamily: "sans-serif",
          lineHeight: 1.2,
          marginBottom: 24,
        }}
      >
        A CLEANER{"\n"}TOMORROW
      </div>
      <div
        style={{
          fontSize: 36,
          color: "#a5d6a7",
          textAlign: "center",
          fontFamily: "sans-serif",
          marginBottom: 60,
          lineHeight: 1.4,
        }}
      >
        Rangapahar Military Station
      </div>
      <div
        style={{
          borderTop: "2px solid rgba(255,255,255,0.35)",
          paddingTop: 40,
          fontSize: 28,
          color: "rgba(255,255,255,0.75)",
          textAlign: "center",
          fontFamily: "sans-serif",
          fontStyle: "italic",
        }}
      >
        Solid Waste Management Complex
      </div>
    </AbsoluteFill>
  );
};
