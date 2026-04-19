import { AbsoluteFill } from 'remotion';
import { linearTiming, TransitionSeries } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { shrinkFade } from './shrinkFade';
import { softWipe } from './SoftWipe';

const Fill: React.FC<{ color: string }> = ({ color }) => (
    <AbsoluteFill style={{ backgroundColor: color }} />
);

export const MyVideo: React.FC = () => {
    // TIPS FOR OVERLAP:
    // If transition takes 30 frames, it borrows 30 frames from the sequence duration.
    // If you want 60 frames of STABLE video + 30 frames of TRANSITION, 
    // you MUST make the sequence duration = 90 (60 + 30).

    return (
        <TransitionSeries>
            <TransitionSeries.Sequence durationInFrames={90}>
                <Fill color="#0b84f3" />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition
                timing={linearTiming({ durationInFrames: 30 })}
                presentation={fade()}
            />
            {/* COMPENSATED for 30f transition */}
            <TransitionSeries.Sequence durationInFrames={90}>
                <Fill color="pink" />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition
                timing={linearTiming({ durationInFrames: 30 })}
                presentation={softWipe({ softness: 0.4, direction: 'from-right' })}
            />
            <TransitionSeries.Sequence durationInFrames={90}>
                <Fill color="#2ecc71" />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition
                timing={linearTiming({ durationInFrames: 30 })}
                presentation={shrinkFade({ initialScale: 0.5 })}
            />
            <TransitionSeries.Sequence durationInFrames={90}>
                <Fill color="orange" />
            </TransitionSeries.Sequence>
        </TransitionSeries>
    );
};