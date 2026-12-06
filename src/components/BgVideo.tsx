import { useEffect, useRef } from "react";

// .m3u8 (HLS) ya da normal .mp4 oynatır.
export default function BgVideo({ src, poster, className = "" }: { src: string; poster?: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let hls: { destroy: () => void } | null = null;
    let cancelled = false;
    if (src.endsWith(".m3u8")) {
      if (video.canPlayType("application/vnd.apple.mpegurl")) video.src = src;
      else
        import("hls.js").then(({ default: Hls }) => {
          if (cancelled || !Hls.isSupported()) return;
          const h = new Hls();
          h.loadSource(src);
          h.attachMedia(video);
          hls = h;
        });
    } else video.src = src;
    video.play().catch(() => {});
    return () => {
      cancelled = true;
      hls?.destroy();
    };
  }, [src]);

  return (
    <video
      ref={ref}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      className={`absolute left-1/2 top-1/2 min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 object-cover ${className}`}
    />
  );
}
