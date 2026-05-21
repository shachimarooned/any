import { Composition } from "remotion";
import { HelloWorld } from "./HelloWorld";
import { RMSVideo, TOTAL_FRAMES } from "./RMSVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="RMSVideo"
        component={RMSVideo}
        durationInFrames={TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
      <Composition
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ message: "Hello, World!" }}
      />
    </>
  );
};
