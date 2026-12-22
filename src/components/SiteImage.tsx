import Image from "next/image";
import { withBasePath } from "@/lib/paths";

type SiteImageProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
  width?: number;
  height?: number;
};

export function SiteImage({
  src,
  alt,
  className,
  sizes,
  priority,
  fill = true,
  width,
  height,
}: SiteImageProps) {
  if (fill) {
    return (
      <Image
        src={withBasePath(src)}
        alt={alt}
        fill
        sizes={sizes ?? "100vw"}
        priority={priority}
        className={className}
      />
    );
  }

  return (
    <Image
      src={withBasePath(src)}
      alt={alt}
      width={width ?? 1200}
      height={height ?? 800}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}
