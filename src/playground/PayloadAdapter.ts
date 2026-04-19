import { staticFile } from "remotion";

export type KonanImage = {
  image_url: string;
  click_time?: string;
  [key: string]: any;
};

export type StructuredImageObject = {
  bride?: { portrait?: KonanImage[]; landscape?: KonanImage[] };
  groom?: { portrait?: KonanImage[]; landscape?: KonanImage[] };
  myphotos?: { portrait?: KonanImage[]; landscape?: KonanImage[] };
  brideandgroom?: { portrait?: KonanImage[]; landscape?: KonanImage[] };
  [key: string]: any;
};

export type KonanPayload = {
  image_list_dict: StructuredImageObject;
  [key: string]: any;
};

export type AgentConfig = {
  transitionType: "fade" | "slide" | "wipe" | "shrinkFade" | "softWipe" | "none";
  effectType: "zoomIn" | "zoomOut" | "panRight" | "none";
  transitionDurationFrames: number;
  imageDurationFrames: number;
  musicUrl?: string;
};

export const flattenPayloadImages = (payload: KonanPayload): string[] => {
  const images = payload.image_list_dict;
  const categoriesToSearch = ["myphotos", "bride", "groom", "brideandgroom"];

  let allImages: KonanImage[] = [];

  for (const cat of categoriesToSearch) {
    if (images[cat]) {
      const portrait = images[cat].portrait || [];
      const landscape = images[cat].landscape || [];
      allImages = [...allImages, ...portrait, ...landscape];
    }
  }

  // Sort by click Time
  allImages.sort((a, b) => {
    const timeA = a.click_time ? new Date(a.click_time).getTime() : 0;
    const timeB = b.click_time ? new Date(b.click_time).getTime() : 0;
    return timeA - timeB;
  });

  const LOCAL_IMAGES = [
    "490A0675.JPG", "490A0681.JPG", "490A0682.JPG", "490A0683.JPG",
    "490A0684.JPG", "490A0685.JPG", "490A0688.JPG", "490A0689.JPG",
    "490A0690.JPG", "490A0723.JPG", "490A0734.JPG", "490A0735.JPG",
    "490A0736.JPG", "490A0740.JPG", "490A0741.JPG", "490A0743.JPG",
    "490A0747.JPG", "490A0748.JPG", "490A0751.JPG", "490A0752.JPG"
  ];

  // Map to local images and slice down to 5 images for testing
  return allImages.map((img, index) => staticFile(LOCAL_IMAGES[index % LOCAL_IMAGES.length])).slice(0, 5);
};
