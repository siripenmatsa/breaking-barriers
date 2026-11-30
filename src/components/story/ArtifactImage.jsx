import { ZoomIn } from "lucide-react";
import { Image } from "@/components/ui/image";
import { useLightbox } from "@/components/story/LightboxProvider";

// An archival image in a cream "photo mat" with its caption directly underneath.
// The whole item is always shown (never cropped); click to enlarge and zoom.
export default function ArtifactImage({ image, className = "", imgClassName = "max-h-[75vh]", eager = false }) {
  const { open } = useLightbox();

  if (!image.url) {
    return (
      <div className="mat flex aspect-[4/3] items-center justify-center p-6 text-center font-ui text-sm text-muted-foreground">
        Image to upload: {image.placeholder_label || image.alt}
      </div>
    );
  }

  return (
    <figure className={className}>
      <button
        type="button"
        onClick={(e) => open(image, e.currentTarget)}
        aria-label={`Enlarge image: ${image.alt}`}
        className="mat relative block w-full cursor-zoom-in overflow-hidden"
      >
        <Image
          src={image.url}
          alt={image.alt}
          loading={eager ? "eager" : "lazy"}
          className={`h-auto w-full rounded-sm object-contain ${imgClassName}`}
        />
        <span
          aria-hidden
          className="absolute bottom-2 right-2 flex size-9 items-center justify-center rounded-full bg-foreground/85 text-primary-foreground"
        >
          <ZoomIn className="size-4" />
        </span>
      </button>
      {image.caption && (
        <figcaption className="mt-3 border-l-2 border-sage pl-3 font-ui text-[0.8rem] leading-snug text-foreground/80">
          {image.caption}
        </figcaption>
      )}
    </figure>
  );
}