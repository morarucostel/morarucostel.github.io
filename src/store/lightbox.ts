import { atom } from "nanostores";

export interface LightboxImageVersion {
  id: string;
  src: string;
  version: number;
  detailsId?: string;
  downloadSrc?: string;
  alt?: string;
  category?: string;
  title?: string;
  caption?: string;
  exif?: {
    camera?: string;
    lens?: string;
    iso?: number;
    aperture?: string;
    shutter?: string;
  };
}

export interface LightboxImage extends Omit<LightboxImageVersion, "version"> {
  permalink?: string;
  version?: number;
  previousVersions?: LightboxImageVersion[];
}

export const isLightboxOpen = atom(false);
export const currentIndex = atom(0);
export const lightboxImages = atom<LightboxImage[]>([]);

export function openLightbox(images: LightboxImage[], index: number = 0) {
  lightboxImages.set(images);
  currentIndex.set(index);
  isLightboxOpen.set(true);
}

export function closeLightbox() {
  isLightboxOpen.set(false);
}

export function nextImage() {
  const index = currentIndex.get();
  const images = lightboxImages.get();
  if (images.length > 0) {
    currentIndex.set((index + 1) % images.length);
  }
}

export function prevImage() {
  const index = currentIndex.get();
  const images = lightboxImages.get();
  if (images.length > 0) {
    currentIndex.set((index - 1 + images.length) % images.length);
  }
}
