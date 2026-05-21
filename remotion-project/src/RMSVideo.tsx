import { Series, staticFile } from "remotion";
import { Intro } from "./compositions/Intro";
import { VideoClip } from "./compositions/VideoClip";
import { WasteSorting } from "./compositions/WasteSorting";
import { Outro } from "./compositions/Outro";

const INTRO_FRAMES = 120;   // 4s
const CLIP_FRAMES = 120;    // 4s each
const SORTING_FRAMES = 180; // 6s
const OUTRO_FRAMES = 120;   // 4s

const CLIPS = [
  "clip01.mp4", "clip02.mp4", "clip03.mp4",
  "clip04.mp4", "clip05.mp4", "clip06.mp4",
  "clip07.mp4", "clip08.mp4", "clip09.mp4",
];

export const RMSVideo: React.FC = () => {
  return (
    <Series>
      <Series.Sequence durationInFrames={INTRO_FRAMES}>
        <Intro />
      </Series.Sequence>

      {CLIPS.map((clip) => (
        <Series.Sequence key={clip} durationInFrames={CLIP_FRAMES}>
          <VideoClip src={staticFile(`videos/${clip}`)} />
        </Series.Sequence>
      ))}

      <Series.Sequence durationInFrames={SORTING_FRAMES}>
        <WasteSorting />
      </Series.Sequence>

      <Series.Sequence durationInFrames={OUTRO_FRAMES}>
        <Outro />
      </Series.Sequence>
    </Series>
  );
};

export const TOTAL_FRAMES =
  INTRO_FRAMES + CLIPS.length * CLIP_FRAMES + SORTING_FRAMES + OUTRO_FRAMES;
