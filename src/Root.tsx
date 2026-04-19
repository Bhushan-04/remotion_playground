import { Composition, staticFile } from 'remotion';
import { Main } from './Main';
import data from './data.json';
import { SlideshowData, SlideshowDataSchema } from './types';
import React from 'react';
import { Comp } from './playground/Comp';
import { MyVideo } from './playground/FadeIn';
import { ConfigurableReelComp } from './playground/ConfigurableReel';

export const RemotionRoot: React.FC = () => {
  const fps = 30;

  // High-precision timestamps (in seconds)
  const BEAT_TIMESTAMPS = [
    1.22,   // Bell 1
    3.0,   // Bell 2
    5.20,   // Bell 3
    7.02,   // Bell 4
    8.15,   // Kick 1
    9.15,   // Snare 1
    10.15,  // Kick 2
    11.15   // Snare 2
  ];

  // Total duration: 12 seconds exactly
  const totalDurationInSeconds = 8;

  return (
    <>
      {/* <Composition
        id="Main"
        component={Main}
        schema={SlideshowDataSchema}
        durationInFrames={totalDurationInSeconds * fps}
        fps={fps}
        width={1920}
        height={1080}
        defaultProps={{
          ...data,
          beatTimestamps: BEAT_TIMESTAMPS
        }}
      /> */}

      {/* <Composition */}
      {/* id="Comp" */}
      {/* component={MyVideo} */}
      {/* // schema={SlideshowDataSchema} */}
      {/* durationInFrames={totalDurationInSeconds * fps} */}
      {/* fps={fps} */}
      {/* width={1920} */}
      {/* height={1080} */}
      {/* // defaultProps={{ */}
      {/* // ...data, */}
      {/* // beatTimestamps: BEAT_TIMESTAMPS */}
      {/* // }} */}
      {/* /> */}
      <ConfigurableReelComp />
    </>
  );
};