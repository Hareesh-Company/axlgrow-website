import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "AXLGROW IT Services";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "IT Services",
    title: "Technology that scales with your ambition",
  });
}
