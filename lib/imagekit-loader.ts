import type { ImageLoaderProps } from "next/image";

const IMAGEKIT_URL = process.env.NEXT_PUBLIC_IMAGEKIT_URL?.replace(/\/+$/, "");

export default function imageKitLoader({
  src,
  width,
  quality,
}: ImageLoaderProps) {
  if (!IMAGEKIT_URL) {
    throw new Error("ImageKit URL is not configured");
  }

  const cleanSrc = src.replace(/^\/+/, "");

  const transformations = [`w-${width}`, `q-${quality || 75}`, "f-auto"];

  return `${IMAGEKIT_URL}/${cleanSrc}?tr=${transformations.join(",")}`;
}
