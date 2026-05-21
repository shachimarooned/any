import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const fade = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 20, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
  });
  const iconScale = interpolate(frame, [10, 40], [0, 1], {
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
        opacity: Math.min(fade, fadeOut),
      }}
    >
      <div style={{ fontSize: 110, transform: `scale(${iconScale})`, marginBottom: 40 }}>
        ♻️
      </div>
      <div
        style={{
          fontSize: 62,
          fontWeight: 900,
          color: "white",
          textAlign: "center",
          fontFamily: "sans-serif",
          lineHeight: 1.15,
          marginBottom: 24,
        }}
      >
        CLEANER &{"\n"}GREENER
      </div>
      <div
        style={{
          fontSize: 42,
          color: "#a5d6a7",
          textAlign: "center",
          fontFamily: "sans-serif",
          marginBottom: 60,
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
