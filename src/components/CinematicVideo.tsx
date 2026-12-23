import { useEffect, useRef, useState } from "react";

interface CinematicVideoProps {
  src: string;
  poster: string;
  mobileSrc?: string;
  className?: string;
  eager?: boolean;
  active?: boolean;
}

type NetworkNavigator = Navigator & {
  connection?: {
    saveData?: boolean;
  };
};

export default function CinematicVideo({
  src,
  poster,
  mobileSrc,
  className = "",
  eager = false,
  active = true,
}: CinematicVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasEnteredViewport, setHasEnteredViewport] = useState(eager);
  const [isVisible, setIsVisible] = useState(eager);
  const [isMobile, setIsMobile] = useState(() => {
    return typeof window !== "undefined" && window.matchMedia("(max-width: 720px)").matches;
  });
  const [saveData, setSaveData] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => {
    return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const activeSrc = isMobile && mobileSrc ? mobileSrc : src;

  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      setHasEnteredViewport(true);
      setIsVisible(true);
      return;
    }

    const loadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEnteredViewport(true);
        }
      },
      { rootMargin: "160px 0px", threshold: 0.01 },
    );

    const playObserver = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.01 },
    );

    loadObserver.observe(element);
    playObserver.observe(element);
    return () => {
      loadObserver.disconnect();
      playObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const connection = (navigator as NetworkNavigator).connection;
    setSaveData(Boolean(connection?.saveData));

    const mediaQuery = window.matchMedia("(max-width: 720px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateViewport = (event: MediaQueryListEvent) => setIsMobile(event.matches);
    const updateMotionPreference = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mediaQuery.addEventListener("change", updateViewport);
    motionQuery.addEventListener("change", updateMotionPreference);
    return () => {
      mediaQuery.removeEventListener("change", updateViewport);
      motionQuery.removeEventListener("change", updateMotionPreference);
    };
  }, []);

  useEffect(() => {
    setFailed(false);
    setReady(false);
  }, [activeSrc]);

  const shouldLoad = !saveData && !reducedMotion && (eager || hasEnteredViewport) && !failed;
  const shouldPlay = shouldLoad && active && isVisible;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!shouldPlay) {
      video.pause();
      return;
    }

    const playback = video.play();
    playback?.catch(() => {
      // Keep the poster visible when autoplay is blocked by the browser.
    });

    return () => video.pause();
  }, [activeSrc, shouldPlay]);

  return (
    <div
      className={`cinematic-video ${className}`}
      style={{ backgroundImage: `url("${poster}")` }}
      aria-hidden="true"
    >
      <video
        ref={videoRef}
        className={`cinematic-video__video ${ready && !failed ? "is-ready" : ""}`}
        src={shouldLoad ? activeSrc : undefined}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        tabIndex={-1}
        onLoadedData={() => setReady(true)}
        onError={() => setFailed(true)}
      />
      {failed && <img className="cinematic-video__fallback" src={poster} alt="" decoding="async" />}
    </div>
  );
}