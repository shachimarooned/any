import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const HelloWorld: React.FC<{ message: string }> = ({ message }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const opacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: "clamp" });
  const scale = interpolate(frame, [0, 30], [0.8, 1], { extrapolateRight: "clamp" });

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 30, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          opacity: Math.min(opacity, fadeOut),
          transform: `scale(${scale})`,
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: 80,
            fontWeight: 900,
            color: "#e94560",
            margin: 0,
            fontFamily: "sans-serif",
            letterSpacing: -2,
          }}
        >
          {message}
        </h1>
        <p
          style={{
            fontSize: 32,
            color: "#a8b2d8",
            margin: "16px 0 0",
            fontFamily: "sans-serif",
          }}
        >
          Made with Remotion
        </p>
      </div>
    </AbsoluteFill>
  );
};
