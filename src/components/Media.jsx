import { useEffect, useRef, useState } from "react";
import { imageUrl, videoUrl } from "../utils";
import { ImageIcon } from "./icons";

// Transparent video needs a different codec per browser:
// Safari / iOS (WebKit) -> HEVC with alpha (.mov), Chrome/Edge/Firefox/Android -> VP9 with alpha (.webm),
// anything else -> H.264 (.mp4, white background).
function pickVideoFile(name, el) {
  const ua = navigator.userAgent;
  const isIOS =
    /iP(hone|ad|od)/.test(ua) ||
    (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const isSafari = /^((?!chrome|android|crios|fxios|edg).)*safari/i.test(ua);
  if ((isIOS || isSafari) && el.canPlayType('video/mp4; codecs="hvc1"')) {
    return `${name}-hevc.mov`;
  }
  if (el.canPlayType('video/webm; codecs="vp9"')) return `${name}.webm`;
  return `${name}.mp4`;
}

function LoopVideo({ name, label, playOnHover, offsetY, onError }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = true; // required for autoplay; React doesn't reliably set the attribute
    el.src = videoUrl(pickVideoFile(name, el));

    // Reduced motion: keep the still poster frame.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const play = () => el.play().catch(() => {});
    const pause = () => el.pause();

    // Grid cards: spin only while the card is hovered (or keyboard-focused).
    if (playOnHover) {
      const card = el.closest("a") ?? el.parentElement;
      el.preload = "auto"; // buffer ahead so hover starts instantly
      card.addEventListener("pointerenter", play);
      card.addEventListener("pointerleave", pause);
      card.addEventListener("focusin", play);
      card.addEventListener("focusout", pause);
      return () => {
        card.removeEventListener("pointerenter", play);
        card.removeEventListener("pointerleave", pause);
        card.removeEventListener("focusin", play);
        card.removeEventListener("focusout", pause);
      };
    }

    // Everywhere else: loop while on screen (saves battery / CPU when scrolled away).
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? play() : pause()),
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [name, playOnHover]);

  return (
    <video
      ref={ref}
      poster={videoUrl(`${name}-poster.webp`)}
      muted
      loop
      playsInline
      preload="metadata"
      disablePictureInPicture
      aria-label={label}
      style={offsetY ? { transform: `translateY(${offsetY})` } : undefined}
      onError={onError}
    />
  );
}

export default function Media({
  src,
  video,
  playOnHover = false,
  videoOffsetY,
  alt = "",
  variant = "photo",
  className = "",
  style,
  iconSize = 20,
  fallback,
  loading = "lazy",
  children,
}) {
  const [failed, setFailed] = useState(false);
  // A transparent video would show the placeholder through it, so only render it when needed.
  const showFallback = !video || failed;

  return (
    <div className={`media media--${variant} ${className}`} style={style}>
      {showFallback && (
        <div className="media-fallback">
          {fallback ?? (
            <>
              <ImageIcon size={iconSize} />
              <span className="mf-label">{src ?? video}</span>
            </>
          )}
        </div>
      )}
      {!failed &&
        (video ? (
          <LoopVideo
            name={video}
            label={alt}
            playOnHover={playOnHover}
            offsetY={videoOffsetY}
            onError={() => setFailed(true)}
          />
        ) : (
          <img
            src={imageUrl(src)}
            alt={alt}
            loading={loading}
            onError={() => setFailed(true)}
          />
        ))}
      {children}
    </div>
  );
}
