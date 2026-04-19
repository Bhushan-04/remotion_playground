import React from 'react';
import { AbsoluteFill } from 'remotion';
import type {
    TransitionPresentation,
    TransitionPresentationComponentProps,
} from '@remotion/transitions';

export type SoftWipeProps = {
    softness?: number; // 0 to 1
    direction?: 'from-left' | 'from-right' | 'from-top' | 'from-bottom';
};

const SoftWipePresentation: React.FC<
    TransitionPresentationComponentProps<SoftWipeProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
    const softness = passedProps.softness ?? 0.2;
    const direction = passedProps.direction ?? 'from-left';
    
    // In a standard wipe, the 'entering' slide usually wipes over the 'exiting' slide.
    // So for the exiting slide, we just show it normally.
    if (presentationDirection === 'exiting') {
        return <AbsoluteFill>{children}</AbsoluteFill>;
    }

    // Calculate the mask position
    // We extend the range by the softness so the gradient completely passes through
    const softnessPercent = softness * 100;
    const progress = presentationProgress * (100 + softnessPercent);
    const start = progress - softnessPercent;
    
    let maskDirection = 'to right';
    if (direction === 'from-right') maskDirection = 'to left';
    if (direction === 'from-top') maskDirection = 'to bottom';
    if (direction === 'from-bottom') maskDirection = 'to top';

    const mask = `linear-gradient(${maskDirection}, black ${start}%, transparent ${progress}%)`;

    return (
        <AbsoluteFill
            style={{
                maskImage: mask,
                WebkitMaskImage: mask,
            }}
        >
            {children}
        </AbsoluteFill>
    );
};

/**
 * A custom presentation that performs a wipe with a soft, gradient edge.
 */
export const softWipe = (
    props: SoftWipeProps = {}
): TransitionPresentation<SoftWipeProps> => {
    return {
        component: SoftWipePresentation,
        props,
    };
};
