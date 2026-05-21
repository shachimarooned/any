import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const Signboard: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const boardSlide = interpolate(frame, [0, 28], [80, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const textFade = interpolate(frame, [15, 40], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #87CEEB 0%, #b0d4e8 40%, #d4e8c2 70%, #8fbc5a 100%)",
        alignItems: "center",
        justifyContent: "center",
        opacity: fadeOut,
      }}
    >
      {/* Sign post */}
      <div
        style={{
          position: "absolute",
          bottom: "15%",
          left: "50%",
          transform: "translateX(-50%)",
          width: 18,
          height: "35%",
          background: "#888",
          borderRadius: 4,
        }}
      />

      {/* The sign board */}
      <div
        style={{
          transform: `translateY(${boardSlide}px)`,
          opacity: textFade,
          width: "85%",
          background: "#1a6b3c",
          border: "6px solid #aaa",
          borderRadius: 8,
          padding: "48px 40px",
          boxShadow: "0 12px 40px rgba(0,0,0,0.4)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
        }}
      >
        <div
          style={{
            fontSize: 54,
            fontWeight: 900,
            color: "white",
            textAlign: "center",
            fontFamily: "sans-serif",
            letterSpacing: 2,
            lineHeight: 1.2,
            textTransform: "uppercase",
          }}
        >
          Solid Waste{"\n"}Management{"\n"}Complex
        </div>
        <div
          style={{
            width: "80%",
            height: 3,
            background: "rgba(255,255,255,0.4)",
            borderRadius: 2,
          }}
        />
        <div
          style={{
            fontSize: 38,
            fontWeight: 700,
            color: "white",
            textAlign: "center",
            fontFamily: "sans-serif",
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          Rangapahar{"\n"}Military Station
        </div>
      </div>

      {/* Ground / trees suggestion */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "18%",
          background: "linear-gradient(180deg, #7ab648 0%, #5a9132 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
