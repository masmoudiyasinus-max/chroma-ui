import { type RefObject, useEffect, useLayoutEffect, useRef, useState } from 'react';

export interface GlidingIndicatorRect {
  left: number;
  top: number;
  width: number;
  height: number;
  borderRadius: string;
  ready: boolean;
  animate: boolean;
}

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

function normalizeBorderRadius4(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  const parts = trimmed.split(/\s+/);
  if (parts.length === 1) return `${parts[0]} ${parts[0]} ${parts[0]} ${parts[0]}`;
  if (parts.length === 2) return `${parts[0]} ${parts[1]} ${parts[0]} ${parts[1]}`;
  if (parts.length === 3) return `${parts[0]} ${parts[1]} ${parts[2]} ${parts[1]}`;
  return `${parts[0]} ${parts[1]} ${parts[2]} ${parts[3]}`;
}

export function useGlidingIndicator(options: {
  containerRef: RefObject<HTMLElement | null>;
  activeSelector: string;
  deps?: ReadonlyArray<unknown>;
  enabled?: boolean;
  observeMutations?: boolean;
}): GlidingIndicatorRect {
  const {
    containerRef,
    activeSelector,
    deps = [],
    enabled = true,
    observeMutations = false,
  } = options;

  const [rect, setRect] = useState<GlidingIndicatorRect>({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    borderRadius: '',
    ready: false,
    animate: false,
  });

  const hasMeasuredRef = useRef(false);
  const canAnimateRef = useRef(false);
  const measureRef = useRef<(fromResize?: boolean) => void>(() => {});

  measureRef.current = (fromResize = false) => {
    const container = containerRef.current;
    if (!container || !enabled) {
      hasMeasuredRef.current = false;
      canAnimateRef.current = false;
      setRect((prev) => (prev.ready ? { ...prev, ready: false, animate: false } : prev));
      return;
    }

    const activeEl = container.querySelector<HTMLElement>(activeSelector);
    if (!activeEl || activeEl.offsetHeight <= 0 || activeEl.offsetWidth <= 0) {
      if (!activeEl) {
        setRect((prev) => (prev.ready ? { ...prev, ready: false, animate: false } : prev));
      }
      return;
    }

    const nextLeft = activeEl.offsetLeft;
    const nextTop = activeEl.offsetTop;
    const nextWidth = activeEl.offsetWidth;
    const nextHeight = activeEl.offsetHeight;
    const nextRadius =
      typeof window !== 'undefined'
        ? normalizeBorderRadius4(window.getComputedStyle(activeEl).borderRadius)
        : '';

    const isInitial = !hasMeasuredRef.current;
    hasMeasuredRef.current = true;

    setRect((prev) => {
      if (
        prev.ready &&
        prev.left === nextLeft &&
        prev.top === nextTop &&
        prev.width === nextWidth &&
        prev.height === nextHeight &&
        prev.borderRadius === nextRadius &&
        prev.animate === (!fromResize && canAnimateRef.current)
      ) {
        return prev;
      }
      return {
        left: nextLeft,
        top: nextTop,
        width: nextWidth,
        height: nextHeight,
        borderRadius: nextRadius,
        ready: true,
        animate: !isInitial && !fromResize && canAnimateRef.current,
      };
    });

    // Arm CSS transition AFTER first painted frame so the very first click always transitions smoothly
    if (isInitial && typeof window !== 'undefined') {
      requestAnimationFrame(() => {
        canAnimateRef.current = true;
        setRect((prev) => (prev.ready && !prev.animate ? { ...prev, animate: true } : prev));
      });
    }
  };

  // Persistent observers (do not tear down on children re-renders)
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !enabled) return;

    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => measureRef.current(true));
      ro.observe(container);
    }

    let mo: MutationObserver | undefined;
    if (observeMutations && typeof MutationObserver !== 'undefined') {
      mo = new MutationObserver(() => measureRef.current(false));
      mo.observe(container, {
        subtree: true,
        attributes: true,
        attributeFilter: ['data-state', 'aria-selected', 'aria-pressed', 'class'],
      });
    }

    return () => {
      ro?.disconnect();
      mo?.disconnect();
    };
  }, [containerRef, enabled, observeMutations]);

  useIsomorphicLayoutEffect(() => {
    measureRef.current(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, activeSelector, ...deps]);

  return rect;
}
