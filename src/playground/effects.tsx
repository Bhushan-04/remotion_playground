import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

export const EffectWrapper: React.FC<{
  effectType: 'zoomIn' | 'zoomOut' | 'panRight' | 'none';
  children: React.ReactNode;
}> = ({ effectType, children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  let transform = 'none';

  if (effectType === 'zoomIn') {
    const scale = interpolate(frame, [0, durationInFrames], [1, 1.15], {
      extrapolateRight: 'clamp',
    });
    transform = `scale(${scale})`;
  } else if (effectType === 'zoomOut') {
    const scale = interpolate(frame, [0, durationInFrames], [1.15, 1], {
      extrapolateRight: 'clamp',
    });
    transform = `scale(${scale})`;
  } else if (effectType === 'panRight') {
    // Scale slightly to hide cropped edges, then translate X
    const scale = 1.1; 
    const translateX = interpolate(frame, [0, durationInFrames], [-5, 5], {
      extrapolateRight: 'clamp',
    });
    transform = `scale(${scale}) translateX(${translateX}%)`;
  }

  return (
    <div style={{ width: '100%', height: '100%', transform, transformOrigin: 'center center' }}>
      {children}
    </div>
  );
};
