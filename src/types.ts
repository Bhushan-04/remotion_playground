import { z } from 'zod';

export const SlideSchema = z.object({
    url: z.string(),
    caption: z.string(),
});

export const SlideshowDataSchema = z.object({
    videoTitle: z.string(),
    outroText: z.string(),
    audioUrl: z.string(),
    slides: z.array(SlideSchema),
    beatTimestamps: z.array(z.number()),
});


export type Slide = z.infer<typeof SlideSchema>;
export type SlideshowData = z.infer<typeof SlideshowDataSchema>;
