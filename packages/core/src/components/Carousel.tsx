import { ChevronLeft, ChevronRight } from 'lucide-react';
import { type ReactNode, useRef, useState } from 'react';
import { IconButton } from './Button.js';
import { cn } from './cn.js';

export interface CarouselItemData {
  id: string;
  content: ReactNode;
}

export interface CarouselProps {
  items: CarouselItemData[];
  className?: string;
  'aria-label'?: string;
}

export function Carousel({
  items,
  className,
  'aria-label': ariaLabel = 'Carousel',
}: CarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(items.length - 1, nextIdx));
    setActiveIndex(clamped);
    const track = trackRef.current;
    if (!track) return;
    const child = track.children[clamped] as HTMLElement | undefined;
    if (child) {
      track.scrollTo({
        left: child.offsetLeft - track.offsetLeft,
        behavior: 'smooth',
      });
    }
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || items.length === 0) return;
    let closestIdx = 0;
    let minDiff = Number.POSITIVE_INFINITY;
    for (let i = 0; i < track.children.length; i++) {
      const child = track.children[i] as HTMLElement;
      const diff = Math.abs(child.offsetLeft - track.offsetLeft - track.scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = i;
      }
    }
    if (closestIdx !== activeIndex) {
      setActiveIndex(closestIdx);
    }
  };

  return (
    <section
      className={cn('cu-carousel', className)}
      aria-roledescription="carousel"
      aria-label={ariaLabel}
    >
      <div className="cu-carousel-controls">
        <IconButton
          size="sm"
          variant="tonal"
          aria-label="Previous slide"
          disabled={activeIndex === 0}
          icon={<ChevronLeft size={16} />}
          onClick={() => scrollToIndex(activeIndex - 1)}
        />
        <div className="cu-carousel-dots" role="tablist" aria-label="Slide selector">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Slide ${idx + 1}`}
              className={cn(
                'cu-carousel-dot cu-focus-ring',
                idx === activeIndex && 'cu-carousel-dot--active',
              )}
              onClick={() => scrollToIndex(idx)}
            />
          ))}
        </div>
        <IconButton
          size="sm"
          variant="tonal"
          aria-label="Next slide"
          disabled={activeIndex >= items.length - 1}
          icon={<ChevronRight size={16} />}
          onClick={() => scrollToIndex(activeIndex + 1)}
        />
      </div>
      <div ref={trackRef} className="cu-carousel-track" onScroll={handleScroll}>
        {items.map((item, idx) => (
          <div
            key={item.id}
            className={cn('cu-carousel-slide', idx === activeIndex && 'cu-carousel-slide--active')}
          >
            {item.content}
          </div>
        ))}
      </div>
    </section>
  );
}
