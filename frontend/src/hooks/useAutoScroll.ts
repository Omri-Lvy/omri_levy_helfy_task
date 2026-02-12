import { useEffect, useCallback } from "react";
import type { EmblaCarouselType } from "embla-carousel";

interface UseAutoScrollProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  emblaApi: EmblaCarouselType | undefined;
  isPaused?: boolean;
}

export const useAutoScroll = ({
  containerRef,
  emblaApi,
  isPaused = false,
}: UseAutoScrollProps) => {
  const stop = useCallback(() => {
    emblaApi?.plugins()?.autoScroll?.stop();
  }, [emblaApi]);

  const play = useCallback(() => {
    emblaApi?.plugins()?.autoScroll?.play();
  }, [emblaApi]);

  useEffect(() => {
    if (isPaused) stop();
    else play();
  }, [isPaused, stop, play]);

  useEffect(() => {
    const carouselContainer = containerRef.current;
    if (!carouselContainer) return;

    const onLeave = () => {
      if (!isPaused) play();
    };

    carouselContainer.addEventListener("mouseenter", stop);
    carouselContainer.addEventListener("mouseleave", onLeave);

    return () => {
      carouselContainer.removeEventListener("mouseenter", stop);
      carouselContainer.removeEventListener("mouseleave", onLeave);
    };
  }, [containerRef, isPaused, stop, play]);

  return { stop, play };
};
