import React from 'react';
import {
    AbsoluteFill,
    interpolate,
    useCurrentFrame,
    useVideoConfig,
    Img
} from 'remotion';

interface SlideProps {
    imageUri: string;
    intensity?: number;
}

export const Slide: React.FC<SlideProps> = ({ imageUri, intensity = 1 }) => {
    const frame = useCurrentFrame();
    const { durationInFrames } = useVideoConfig();

    // The scale range increases with intensity
    const maxScale = 1.1 + (intensity * 0.15);

    const scale = interpolate(
        frame,
        [0, durationInFrames],
        [1, maxScale],
        { extrapolateRight: 'clamp' }
    );

    // Subtle panning based on intensity
    const panX = interpolate(
        frame,
        [0, durationInFrames],
        [0, 20 * intensity],
        { extrapolateRight: 'clamp' }
    );

    const panY = interpolate(
        frame,
        [0, durationInFrames],
        [0, 10 * intensity],
        { extrapolateRight: 'clamp' }
    );


    return (
        <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: 'black' }}>
            <Img
                src={imageUri}
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transform: `scale(${scale}) translate(${panX}px, ${panY}px)`,
                    filter: 'contrast(1.1) saturate(1.1)'
                }}
            />
        </AbsoluteFill>
    );
};