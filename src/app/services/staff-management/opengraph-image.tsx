import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "AXLGROW Staff Management";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "Staff Management",
    title: "The right people, ready when you are",
  });
}
