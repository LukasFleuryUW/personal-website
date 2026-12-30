import Image from "next/image";
import Link from "next/link";
import VideoBlock from "./VideoBlock";
import GearboxViewer3D from "./GearboxViewer3D";

export type MediaImage = { type?: "image"; src: string; alt: string; badge?: string };
export type MediaVideo = {
  type: "video";
  src: string;
  poster?: string;
  alt: string;
  hasSound?: boolean;
  badge?: string;
};
export type Media = MediaImage | MediaVideo;

export type Experience = {
  role: string;
  org: string;
  place: string;
  period: string;
  bullets: string[];
  tags?: string[];
  image?: { src: string; alt: string; badge?: string };
  video?: {
    src: string;
    poster?: string;
    alt: string;
    hasSound?: boolean;
    badge?: string;
  };
  extraVideos?: {
    src: string;
    poster?: string;
    alt: string;
    hasSound?: boolean;
    badge?: string;
  }[];
  extraImages?: {
    src: string;
    alt: string;
    badge?: string;
  }[];
  // Full-width video under the 2-column strip (spans both columns). `aspect` should match the
  // clip's real ratio so it isn't cropped, e.g. "aspect-[1920/1032]".
  wideVideo?: {
    src: string;
    poster?: string;
    alt: string;
    hasSound?: boolean;
    badge?: string;
    aspect: string;
  };
  // Full-width image rendered under `wideVideo`. `aspect` should match the image's real ratio.
  wideImage?: {
    src: string;
    alt: string;
    badge?: string;
    aspect: string;
  };
  // Full-width interactive 3D model (.glb) rendered after `wideImage`.
  model3d?: {
    src: string;
    alt: string;
    badge?: string;
    aspect: string;
  };
  // Labelled spec lists rendered under the last media piece (e.g. "The Hardware", "The Software").
  details?: {
    heading: string;
    items: {
      label?: string; // bold lead-in, e.g. "ROS 2"
      text: string;
      link?: { text: string; href: string }; // optional inline link appended after `text`
    }[];
  }[];
  imageLayout?: "side" | "wide";
  mediaAspect?: string; // Tailwind aspect class for the side-by-side media strip
  cardFit?: "cover" | "contain"; // how the landing-card cover image fits
  cardRotate?: 0 | 90 | 180 | 270; // clockwise rotation of the landing-card cover
  shareImage?: string; // 1200x630 preview shown when the project link is shared
  assembly?: "drone"; // adds the interactive drone assembly to the project page
  cardImage?: { src: string; alt: string }; // card cover (carousel + /projects) only; project page media still uses `image`
};

function MediaBadge({ label }: { label: string }) {
  return (
    <span className="pointer-events-none absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-accent/50 bg-black/55 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-accent backdrop-blur-sm">
      <span
        aria-hidden
        className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
      />
      {label}
    </span>
  );
}

function MediaTile({
  media,
  aspect,
  sizes,
  className,
}: {
  media: Media;
  aspect: string;
  sizes: string;
  className?: string;
}) {
  const cls = `relative w-full overflow-hidden rounded-xl border-2 border-accent/30 bg-white/[0.02] ${aspect} ${className ?? ""}`;
  if (media.type === "video") {
    return (
      <div className={cls}>
        {media.badge ? <MediaBadge label={media.badge} /> : null}
        <VideoBlock
          src={media.src}
          poster={media.poster}
          alt={media.alt}
          hasSound={media.hasSound}
          fit="cover"
        />
      </div>
    );
  }
  return (
    <div className={cls}>
      {media.badge ? <MediaBadge label={media.badge} /> : null}
      <Image
        src={media.src}
        alt={media.alt}
        fill
        sizes={sizes}
        className="object-cover"
      />
    </div>
  );
}

export default function ExperienceCard({
  index,
  data,
  id,
  mediaFirst = false,
}: {
  index: number;
  data: Experience;
  id?: string;
  // Projects pass true: media first, text after. Work page keeps text first.
  mediaFirst?: boolean;
}) {
  const layout = data.imageLayout ?? "side";

  // `width` keeps the text inside the same margins as the media above/below it.
  // Project pages (mediaFirst) justify the bullets so each line runs to both
  // edges; hyphens-auto keeps justified lines from leaving wide word gaps.
  const justified = mediaFirst;
  const bulletList = (className: string) => (
    <ul className={`space-y-2 text-ink-muted text-haze ${className}`}>
      {data.bullets.map((b, i) => (
        <li key={i} className="flex gap-3 leading-relaxed">
          <span className="mt-2.5 h-px w-4 shrink-0 bg-white/20" />
          <span className={justified ? "text-justify hyphens-auto" : ""}>{b}</span>
        </li>
      ))}
    </ul>
  );

  const hasImage = !!data.image;
  const hasVideo = !!data.video;
  const hasBoth = hasImage && hasVideo;

  const imageMedia: Media | null = data.image
    ? { type: "image", src: data.image.src, alt: data.image.alt, badge: data.image.badge }
    : null;
  const videoMedia: Media | null = data.video
    ? {
        type: "video",
        src: data.video.src,
        poster: data.video.poster,
        alt: data.video.alt,
        hasSound: data.video.hasSound,
        badge: data.video.badge,
      }
    : null;

  const stripAspect = data.mediaAspect ?? "aspect-[4/5]";

  return (
    <article id={id} className="scroll-mt-24 grid gap-6 border-t border-white/5 py-10 md:grid-cols-[140px_1fr] md:gap-12">
      <div className="flex items-baseline gap-3 font-mono text-xs uppercase tracking-[0.18em] text-ink-subtle md:flex-col md:items-start md:gap-2">
        <span>{String(index).padStart(2, "0")}</span>
        <span className="text-ink-muted">{data.period}</span>
      </div>

      <div>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="title text-2xl text-ink md:text-3xl">
            {data.role}
          </h3>
          <span className="text-ink-subtle">·</span>
          <span className="text-lg text-ink-muted">{data.org}</span>
        </div>

        {hasBoth ? (
          /* 2-column media strip (photo + video) with bullets before or after it */
          <>
            {mediaFirst ? null : bulletList("mt-6 sm:max-w-[85%]")}
            <div className={`${mediaFirst ? "mt-6" : "mt-8"} grid gap-4 sm:max-w-[85%] sm:grid-cols-2`}>
              {imageMedia ? (
                <MediaTile
                  media={imageMedia}
                  aspect={stripAspect}
                  sizes="(min-width: 768px) 340px, 100vw"
                />
              ) : null}
              {videoMedia ? (
                <MediaTile
                  media={videoMedia}
                  aspect={stripAspect}
                  sizes="(min-width: 768px) 340px, 100vw"
                />
              ) : null}
              {data.extraVideos?.map((v, i) => (
                <MediaTile
                  key={`xv-${i}`}
                  media={{
                    type: "video",
                    src: v.src,
                    poster: v.poster,
                    alt: v.alt,
                    hasSound: v.hasSound,
                    badge: v.badge,
                  }}
                  aspect={stripAspect}
                  sizes="(min-width: 768px) 340px, 100vw"
                />
              ))}
              {data.extraImages?.map((img, i) => (
                <MediaTile
                  key={`xi-${i}`}
                  media={{
                    type: "image",
                    src: img.src,
                    alt: img.alt,
                    badge: img.badge,
                  }}
                  aspect={stripAspect}
                  sizes="(min-width: 768px) 340px, 100vw"
                />
              ))}
              {data.wideVideo ? (
                <MediaTile
                  media={{
                    type: "video",
                    src: data.wideVideo.src,
                    poster: data.wideVideo.poster,
                    alt: data.wideVideo.alt,
                    hasSound: data.wideVideo.hasSound,
                    badge: data.wideVideo.badge,
                  }}
                  aspect={data.wideVideo.aspect}
                  sizes="(min-width: 768px) 700px, 100vw"
                  className="sm:col-span-2"
                />
              ) : null}
              {data.wideImage ? (
                <MediaTile
                  media={{
                    type: "image",
                    src: data.wideImage.src,
                    alt: data.wideImage.alt,
                    badge: data.wideImage.badge,
                  }}
                  aspect={data.wideImage.aspect}
                  sizes="(min-width: 768px) 700px, 100vw"
                  className="sm:col-span-2"
                />
              ) : null}
              {data.model3d ? (
                <div
                  className={`relative w-full overflow-hidden rounded-xl border-2 border-accent/30 bg-white/[0.02] sm:col-span-2 ${data.model3d.aspect}`}
                >
                  {data.model3d.badge ? <MediaBadge label={data.model3d.badge} /> : null}
                  <GearboxViewer3D src={data.model3d.src} alt={data.model3d.alt} />
                </div>
              ) : null}
            </div>
            {mediaFirst ? bulletList("mt-8 sm:max-w-[85%]") : null}
            {data.details?.length ? (
              <div className="mt-10 grid gap-8 sm:max-w-[85%] sm:grid-cols-2">
                {data.details.map((section) => (
                  <section key={section.heading}>
                    <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                      {section.heading}
                    </h4>
                    <ul className="mt-4 space-y-2 text-ink-muted text-haze">
                      {section.items.map((item, i) => (
                        <li key={i} className="flex gap-3 leading-relaxed">
                          <span className="mt-2.5 h-px w-4 shrink-0 bg-white/20" />
                          <span className={justified ? "text-justify hyphens-auto" : ""}>
                            {item.label ? (
                              <span className="font-medium text-ink">{item.label}: </span>
                            ) : null}
                            {item.text}
                            {item.link ? (
                              <>
                                {" "}
                                <Link
                                  href={item.link.href}
                                  className="text-accent underline-offset-4 hover:underline"
                                >
                                  {item.link.text}
                                </Link>
                              </>
                            ) : null}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            ) : null}
          </>
        ) : layout === "side" ? (
          <div className="mt-6 grid gap-6 md:grid-cols-[280px_1fr] md:gap-8">
            {(imageMedia || videoMedia) ? (
              <MediaTile
                media={(videoMedia ?? imageMedia)!}
                aspect="aspect-[4/3] md:aspect-[3/4] md:max-w-[280px]"
                sizes="(min-width: 768px) 280px, 100vw"
              />
            ) : null}

            {bulletList("")}
          </div>
        ) : (
          <>
            {mediaFirst ? null : bulletList("mt-6")}
            {(imageMedia || videoMedia) ? (
              <div className={`relative ${mediaFirst ? "mt-6" : "mt-8"} aspect-[16/9] w-full overflow-hidden rounded-xl border-2 border-accent/30 bg-white/[0.02]`}>
                {(videoMedia ?? imageMedia)!.type === "video" ? (
                  <VideoBlock
                    src={videoMedia!.src}
                    poster={videoMedia!.poster}
                    alt={videoMedia!.alt}
                    hasSound={videoMedia!.hasSound}
                    fit="contain"
                  />
                ) : (
                  <Image
                    src={imageMedia!.src}
                    alt={imageMedia!.alt}
                    fill
                    sizes="(min-width: 768px) 720px, 100vw"
                    className="object-contain"
                  />
                )}
              </div>
            ) : null}
            {data.extraImages?.map((img, i) => (
              <div
                key={`wxi-${i}`}
                className="relative mt-4 aspect-[16/9] w-full overflow-hidden rounded-xl border-2 border-accent/30 bg-white/[0.02]"
              >
                {img.badge ? <MediaBadge label={img.badge} /> : null}
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 768px) 720px, 100vw"
                  className="object-contain"
                />
              </div>
            ))}
            {mediaFirst ? bulletList("mt-8") : null}
          </>
        )}

        {data.tags?.length ? (
          <div className={`mt-5 flex flex-wrap gap-2 ${justified && hasBoth ? "sm:max-w-[85%]" : ""}`}>
            {data.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle"
              >
                {t}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
