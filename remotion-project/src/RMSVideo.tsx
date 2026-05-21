import { Series, staticFile } from "remotion";
import { VideoClip } from "./compositions/VideoClip";
import { WasteSorting } from "./compositions/WasteSorting";
import { CleanerGreener } from "./compositions/CleanerGreener";
import { ThirdSlide } from "./compositions/ThirdSlide";

const CLIP_FRAMES = 120;    // 4s each
const SLIDE_FRAMES = 180;   // 6s each

const CLIPS = [
  "clip01.mp4", "clip02.mp4", "clip03.mp4",
  "clip04.mp4", "clip05.mp4", "clip06.mp4",
  "clip07.mp4", "clip08.mp4", "clip09.mp4",
];

export const RMSVideo: React.FC = () => {
  return (
    <Series>
      {/* Videos first — in chronological WhatsApp order */}
      {CLIPS.map((clip) => (
        <Series.Sequence key={clip} durationInFrames={CLIP_FRAMES}>
          <VideoClip src={staticFile(`videos/${clip}`)} />
        </Series.Sequence>
      ))}

      {/* Photo 10: Waste Sorting infographic */}
      <Series.Sequence durationInFrames={SLIDE_FRAMES}>
        <WasteSorting />
      </Series.Sequence>

      {/* Photo 11: Cleaner & Greener RMS */}
      <Series.Sequence durationInFrames={SLIDE_FRAMES}>
        <CleanerGreener />
      </Series.Sequence>

      {/* Photo 12: Third slide */}
      <Series.Sequence durationInFrames={SLIDE_FRAMES}>
        <ThirdSlide />
      </Series.Sequence>
    </Series>
  );
};

export const TOTAL_FRAMES =
  CLIPS.length * CLIP_FRAMES + 3 * SLIDE_FRAMES;
