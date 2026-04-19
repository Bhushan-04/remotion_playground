import React from 'react';
import {
    Series,
    Audio,
    AbsoluteFill,
    useVideoConfig,
    staticFile,
    interpolate,
    useCurrentFrame,
    spring
} from 'remotion';
import { SlideshowData } from './types';
import { Slide } from './Slide';
import { Intro } from './Intro';

const Caption: React.FC<{ text: string }> = ({ text }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const opacity = interpolate(
        frame,
        [0, 10, 45, 55], // Fade in then fade out before the next beat
        [0, 1, 1, 0],
        { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );

    const translateY = interpolate(
        frame,
        [0, 10],
        [20, 0],
        { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );

    if (!text) return null;

    return (
        <div style={{
            position: 'absolute',
            bottom: 120,
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            opacity,
            transform: `translateY(${translateY}px)`,
        }}>
            <div style={{
                backgroundColor: 'rgba(0,0,0,0.6)',
                backdropFilter: 'blur(8px)',
                padding: '16px 40px',
                borderRadius: '60px',
                border: '1px solid rgba(255,255,255,0.2)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
            }}>
                <span style={{
                    color: 'white',
                    fontSize: 48,
                    fontWeight: '700',
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                }}>
                    {text}
                </span>
            </div>
        </div>
    );
};

export const Main: React.FC<SlideshowData> = ({
    slides,
    audioUrl,
    beatTimestamps = [],
    videoTitle,
    outroText
}) => {
    const { fps, durationInFrames } = useVideoConfig();

    // Convert seconds to frame indices
    const beatFrames = beatTimestamps.map(t => Math.round(t * fps));
    console.log(beatFrames);

    // Add start and end points to calculate durations easily
    const timeline = [0, ...beatFrames, durationInFrames];

    return (
        <AbsoluteFill style={{ backgroundColor: 'black' }}>
            <Audio src={staticFile(audioUrl)} />

            <Series>
                {slides.slice(0, timeline.length - 1).map((slide, index) => {
                    const duration = timeline[index + 1] - timeline[index];
                    const isHighEnergy = index >= 5;
                    const isIntro = index === 0;
                    const isOutro = index === timeline.length - 2;

                    return (
                        <Series.Sequence
                            key={index}
                            durationInFrames={duration}
                        >
                            {isIntro ? (
                                <Intro title={videoTitle} />
                            ) : isOutro ? (
                                <AbsoluteFill style={{ backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' }}>
                                    <Slide imageUri={slide.url} intensity={3} />
                                    <div style={{
                                        position: 'absolute',
                                        inset: 0,
                                        backgroundColor: 'rgba(0,0,0,0.5)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'center',
                                        alignItems: 'center'
                                    }}>
                                        <h2 style={{
                                            color: 'white',
                                            fontSize: 100,
                                            fontWeight: '900',
                                            textTransform: 'uppercase',
                                            letterSpacing: '5px',
                                            fontFamily: 'system-ui, -apple-system, sans-serif',
                                        }}>
                                            {outroText}
                                        </h2>
                                        <div style={{ height: 4, width: 200, backgroundColor: 'white', marginTop: 20 }} />
                                    </div>
                                </AbsoluteFill>
                            ) : (
                                <>
                                    <Slide
                                        imageUri={slide.url}
                                        intensity={isHighEnergy ? 2.5 : 1}
                                    />
                                    <Caption text={slide.caption} />
                                </>
                            )}
                        </Series.Sequence>
                    );
                })}
            </Series>
        </AbsoluteFill>
    );
};