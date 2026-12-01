import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { ImageAsset } from "@/types/content";
import { Placeholder } from "@/components/ui/placeholder";

interface ScreenshotGalleryProps {
  screenshots: ImageAsset[];
  lang: Locale;
  dict: Dictionary;
}

export function ScreenshotGallery({
  screenshots,
  lang,
  dict,
}: ScreenshotGalleryProps) {
  if (screenshots.length === 0) {
    return (
      <Placeholder
        label={dict.common.contentPending}
        title={dict.projects.screenshotsLabel}
        description={dict.projects.screenshotsPendingDescription}
      />
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {screenshots.map((shot) => (
        <figure
          key={shot.src}
          className="overflow-hidden rounded-sm border border-border bg-surface"
        >
          <Image
            src={shot.src}
            alt={shot.alt[lang]}
            width={shot.width}
            height={shot.height}
            loading="lazy"
            className="h-auto w-full object-cover"
          />
          <figcaption className="border-t border-border px-4 py-3 text-sm text-muted-foreground">
            {shot.alt[lang]}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
