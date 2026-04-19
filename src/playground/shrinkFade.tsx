import React from 'react';
import { AbsoluteFill } from 'remotion';
import type {
    TransitionPresentation,
    TransitionPresentationComponentProps,
} from '@remotion/transitions';

export type ShrinkFadeProps = {
    initialScale?: number;
};

const ShrinkFadePresentation: React.FC<
    TransitionPresentationComponentProps<ShrinkFadeProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
    const initialScale = passedProps.initialScale ?? 0.8;
    
    // presentationProgress goes from 0 to 1 during the transition
    
    const opacity = presentationDirection === 'entering' 
        ? presentationProgress 
        : 1 - presentationProgress;
        
    const scale = presentationDirection === 'entering'
        ? initialScale + (1 - initialScale) * presentationProgress
        : 1 - (1 - initialScale) * presentationProgress;

    return (
        <AbsoluteFill
            style={{
                opacity,
                transform: `scale(${scale})`,
            }}
        >
            {children}
        </AbsoluteFill>
    );
};

/**
 * A custom presentation that shrinks and fades scenes.
 */
export const shrinkFade = (
    props: ShrinkFadeProps = {}
): TransitionPresentation<ShrinkFadeProps> => {
    return {
        component: ShrinkFadePresentation,
        props,
    };
};
