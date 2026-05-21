import { AbsoluteFill, Audio, Series, staticFile } from "remotion";
import { VideoClip } from "./compositions/VideoClip";
import { Signboard } from "./compositions/Signboard";
import { WasteSorting } from "./compositions/WasteSorting";
import { CleanerGreener } from "./compositions/CleanerGreener";

const CLIP_FRAMES = 120;   // 4s each
const SLIDE_FRAMES = 180;  // 6s each

const CLIPS = [
  "clip01.mp4", "clip02.mp4", "clip03.mp4",
  "clip04.mp4", "clip05.mp4", "clip06.mp4",
  "clip07.mp4", "clip08.mp4", "clip09.mp4",
];

export const TOTAL_FRAMES = CLIPS.length * CLIP_FRAMES + 3 * SLIDE_FRAMES;

export const RMSVideo: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Background music across the whole video */}
      <Audio
        src={staticFile("bgm.mp3")}
        volume={0.6}
        startFrom={0}
      />

      <Series>
        {/* Videos 1–9 in chronological order */}
        {CLIPS.map((clip) => (
          <Series.Sequence key={clip} durationInFrames={CLIP_FRAMES}>
            <VideoClip src={staticFile(`videos/${clip}`)} />
          </Series.Sequence>
        ))}

        {/* Photo 1: Signboard — establishes location */}
        <Series.Sequence durationInFrames={SLIDE_FRAMES}>
          <Signboard />
        </Series.Sequence>

        {/* Photo 2: Waste Sorting infographic — education */}
        <Series.Sequence durationInFrames={SLIDE_FRAMES}>
          <WasteSorting />
        </Series.Sequence>

        {/* Photo 3: Cleaner & Greener RMS — closing brand */}
        <Series.Sequence durationInFrames={SLIDE_FRAMES}>
          <CleanerGreener />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
