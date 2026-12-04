import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Contact AXLGROW Technologies";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "Contact us",
    title: "Let's talk about your business",
  });
}
