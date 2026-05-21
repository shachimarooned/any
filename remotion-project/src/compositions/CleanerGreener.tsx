import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const CleanerGreener: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const headerSlide = interpolate(frame, [0, 25], [-400, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const subtitleFade = interpolate(frame, [20, 45], [0, 1], { extrapolateRight: "clamp" });
  const taglineFade = interpolate(frame, [35, 55], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: "#f1f5f1", opacity: fadeOut }}>
      {/* Dark green header */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "48%",
          background: "linear-gradient(160deg, #1b5e20 0%, #2e7d32 100%)",
          transform: `translateY(${headerSlide}px)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "80px 60px",
        }}
      >
        <div
          style={{
            fontSize: 58,
            fontWeight: 900,
            color: "white",
            textAlign: "center",
            fontFamily: "sans-serif",
            letterSpacing: 3,
            lineHeight: 1.15,
          }}
        >
          CLEANER &{"\n"}GREENER
        </div>
        <div
          style={{
            fontSize: 130,
            fontWeight: 900,
            color: "white",
            fontFamily: "sans-serif",
            letterSpacing: -4,
            marginTop: 8,
            lineHeight: 1,
          }}
        >
          RMS
        </div>
      </div>

      {/* Bottom content */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "52%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 70px",
          gap: 28,
          opacity: subtitleFade,
        }}
      >
        <div
          style={{
            fontSize: 38,
            fontWeight: 700,
            color: "#1b5e20",
            textAlign: "center",
            fontFamily: "sans-serif",
          }}
        >
          Rangapahar Military Station
        </div>
        <div
          style={{
            fontSize: 30,
            color: "#444",
            textAlign: "center",
            fontFamily: "sans-serif",
            lineHeight: 1.4,
          }}
        >
          Solid Waste Management Complex
        </div>
        <div
          style={{
            marginTop: 20,
            borderTop: "2px solid #2e7d32",
            paddingTop: 30,
            width: "100%",
            fontSize: 32,
            color: "#2e7d32",
            textAlign: "center",
            fontFamily: "sans-serif",
            fontStyle: "italic",
            fontWeight: 600,
            opacity: taglineFade,
          }}
        >
          "Segregation at Source is the Key"
        </div>
      </div>
    </AbsoluteFill>
  );
};
