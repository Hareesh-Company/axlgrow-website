import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "AXLGROW Digital Marketing";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "Digital Marketing",
    title: "Turn visibility into business growth",
  });
}
