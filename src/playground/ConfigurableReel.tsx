import React, { useMemo } from "react";
import { AbsoluteFill, Composition, Img, Sequence, Audio } from "remotion";
import {
  TransitionSeries,
  linearTiming,
} from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { softWipe } from "./SoftWipe";
import { shrinkFade } from "./shrinkFade";
import { EffectWrapper } from "./effects";
import { mockKonanPayload } from "./mockPayload";
import { AgentConfig, flattenPayloadImages, KonanPayload } from "./PayloadAdapter";

export const ConfigurableReel: React.FC<{
  payload: KonanPayload;
  config: AgentConfig;
}> = ({ payload, config }) => {
  // 1. Flatten the payload based on priorities
  const imageList = useMemo(() => flattenPayloadImages(payload), [payload]);

  // Map user string configs to Remotion Transitions
  const getTransition = () => {
    switch (config.transitionType) {
      case "slide":
        return slide();
      case "wipe":
        return wipe();
      case "shrinkFade":
        return shrinkFade();
      case "softWipe":
        return softWipe({ softness: 0.3 });
      case "fade":
      default:
        return fade();
    }
  };

  const hasTransition = config.transitionType !== "none";

  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <TransitionSeries>
        {imageList.map((url, index) => {
          return (
            <React.Fragment key={url}>
              <TransitionSeries.Sequence durationInFrames={config.imageDurationFrames}>
                <EffectWrapper effectType={config.effectType}>
                  <AbsoluteFill>
                    <Img
                      src={url}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </AbsoluteFill>
                </EffectWrapper>
              </TransitionSeries.Sequence>

              {/* Add Transition if not the last image */}
              {hasTransition && index !== imageList.length - 1 ? (
                <TransitionSeries.Transition
                  presentation={getTransition() as any}
                  timing={linearTiming({ durationInFrames: config.transitionDurationFrames })}
                />
              ) : null}
            </React.Fragment>
          );
        })}
      </TransitionSeries>

      {/* Render optional audio */}
      {config.musicUrl && <Audio src={config.musicUrl} volume={0.5} />}

    </AbsoluteFill>
  );
};

// Exporting composition bound to a demo prop payload for Remotion Editor
export const ConfigurableReelComp: React.FC = () => {
  const images = flattenPayloadImages(mockKonanPayload as unknown as KonanPayload);
  const totalImages = images.length;

  const tempConfig: AgentConfig = {
    transitionType: "shrinkFade",
    effectType: "zoomIn",
    transitionDurationFrames: 45,
    imageDurationFrames: 150, // 5 seconds per image
  };

  // Calculate actual duration needed with transition overlap compensation
  const durationNeeded =
    (totalImages * tempConfig.imageDurationFrames) -
    ((totalImages - 1) * tempConfig.transitionDurationFrames);

  return (
    <Composition
      id="AgentConfigurableReel"
      component={ConfigurableReel}
      durationInFrames={durationNeeded > 0 ? durationNeeded : 30}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        payload: mockKonanPayload as unknown as KonanPayload,
        config: tempConfig,
      }}
    />
  );
};
