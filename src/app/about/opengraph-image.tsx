import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "About AXLGROW Technologies";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "About us",
    title: "One partner for people, marketing and technology",
  });
}
