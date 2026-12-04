import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "AXLGROW Technologies";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "Innovate • Elevate • Grow",
    title: "Business solutions for people, marketing and technology",
  });
}
