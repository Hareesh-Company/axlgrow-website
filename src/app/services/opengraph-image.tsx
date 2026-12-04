import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "AXLGROW Technologies services";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "Our services",
    title: "Staff Management, Digital Marketing & IT Services",
  });
}
