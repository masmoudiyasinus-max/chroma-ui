import { type PointerEvent, useCallback } from 'react';

export function useRipple() {
  return useCallback((event: PointerEvent<HTMLElement>) => {
    const target = event.currentTarget;
    if (!target || target.hasAttribute('disabled')) return;

    const motionRoot = target.closest('[data-cu-motion]') ?? document.documentElement;
    if (motionRoot?.getAttribute('data-cu-motion') === 'paused') {
      return;
    }

    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2.1;
    const x = event.clientX ? event.clientX - rect.left : rect.width / 2;
    const y = event.clientY ? event.clientY - rect.top : rect.height / 2;

    const wave = document.createElement('span');
    wave.className = 'cu-ripple-wave';
    wave.style.width = `${size}px`;
    wave.style.height = `${size}px`;
    wave.style.left = `${x - size / 2}px`;
    wave.style.top = `${y - size / 2}px`;

    target.appendChild(wave);
    const cleanup = () => wave.remove();
    wave.addEventListener('animationend', cleanup, { once: true });
    if (typeof window !== 'undefined' && window.getComputedStyle(wave).animationName === 'none') {
      cleanup();
    }
  }, []);
}
