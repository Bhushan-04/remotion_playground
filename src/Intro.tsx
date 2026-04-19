import React from 'react';
import {
    AbsoluteFill,
    spring,
    useCurrentFrame,
    useVideoConfig,
    interpolate
} from 'remotion';

interface IntroProps {
    title: string;
    backgroundImage?: string;
}

export const Intro: React.FC<IntroProps> = ({ title, backgroundImage }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const entrance = spring({
        frame,
        fps,
        config: {
            stiffness: 100,
            damping: 15,
        },
    });

    return (
        <AbsoluteFill style={{
            backgroundColor: '#000',
            justifyContent: 'center',
            alignItems: 'center',
            overflow: 'hidden'
        }}>
            {backgroundImage && (
                <div style={{ position: 'absolute', inset: 0 }}>
                    <img 
                        src={backgroundImage} 
                        style={{ 
                            width: '100%', 
                            height: '100%', 
                            objectFit: 'cover',
                            filter: 'brightness(0.4) blur(4px)' 
                        }} 
                    />
                </div>
            )}
            
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                zIndex: 1,
                transform: `scale(${entrance})`,
            }}>
                <div style={{
                    height: '4px',
                    width: '100px',
                    backgroundColor: '#fff',
                    marginBottom: '40px',
                    borderRadius: '2px'
                }} />
                <h1 style={{
                    fontSize: '140px',
                    fontWeight: '900',
                    color: 'white',
                    textAlign: 'center',
                    margin: 0,
                    textTransform: 'uppercase',
                    letterSpacing: '8px',
                    textShadow: '0 10px 30px rgba(0,0,0,0.5)',
                    fontFamily: 'system-ui, -apple-system, sans-serif'
                }}>
                    {title}
                </h1>
                <div style={{
                    height: '4px',
                    width: '100px',
                    backgroundColor: '#fff',
                    marginTop: '40px',
                    borderRadius: '2px'
                }} />
            </div>
        </AbsoluteFill>
    );
};