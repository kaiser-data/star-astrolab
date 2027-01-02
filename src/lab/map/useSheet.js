import { useCallback, useEffect, useRef } from 'react';
import { nextStop, STOPS } from './sheet';

/**
 * On phones the card is a sheet that is pulled up from the bottom and rests at three
 * heights. The position is written straight to the element: a drag must not re-render.
 * @param card ref of the sheet; it holds [data-grab] (handle and heading) and [data-body]
 */
export function useSheet({ card, active, onClose, onRest }) {
  const stop = useRef('peek');
  const latest = useRef({});
  latest.current = { onClose, onRest };

  const heights = useCallback(() => {
    const el = card.current;
    if (!el) return { peek: 0, half: 0, full: 0 };
    const full = el.offsetHeight;
    const head = [...el.querySelectorAll('[data-grab]')].reduce((s, e) => s + e.offsetHeight, 0);
    return { peek: Math.min(full, head + 58), half: Math.min(full, Math.round(window.innerHeight * 0.5)), full };
  }, [card]);

  const snap = useCallback((to) => {
    const el = card.current;
    if (!el) return;
    stop.current = to;
    el.dataset.stop = to; // first: a full sheet shows the whole description, which changes the heights
    const h = heights();
    el.style.transform = `translateY(${h.full - h[to]}px)`;
    latest.current.onRest?.();
  }, [card, heights]);

  useEffect(() => {
    const el = card.current;
    if (!active || !el) { if (el) el.style.transform = ''; return undefined; }
    const gone = new AbortController(), { signal } = gone;
    let drag = null, draggedAt = 0;
    // The heading always moves the sheet; the text does too, until the sheet is full and scrolls.
    const moves = (t) => t.closest('[data-grab]') || (stop.current !== 'full' && t.closest('[data-body]'));
    el.addEventListener('pointerdown', (e) => {
      if (!moves(e.target) || e.target.closest('[data-close]')) return;
      const h = heights();
      drag = { y0: e.clientY, y: e.clientY, t: performance.now(), base: h.full - h[stop.current] };
    }, { signal });
    window.addEventListener('pointermove', (e) => {
      if (!drag) return;
      drag.y = e.clientY;
      if (Math.abs(drag.y - drag.y0) <= 5) return;
      el.dataset.dragging = '';
      el.style.transform = `translateY(${Math.max(0, drag.base + drag.y - drag.y0)}px)`;
    }, { signal });
    const end = () => {
      if (!drag) return;
      const { y0, y, t } = drag, dy = y - y0;
      drag = null;
      delete el.dataset.dragging;
      if (Math.abs(dy) <= 5) return; // a tap, handled below
      draggedAt = performance.now();
      const to = nextStop(heights(), stop.current, dy, draggedAt - t);
      if (to) snap(to); else latest.current.onClose();
    };
    window.addEventListener('pointerup', end, { signal });
    window.addEventListener('pointercancel', end, { signal });
    el.addEventListener('click', (e) => {
      if (e.target.closest('[data-close]')) return;
      const dragged = performance.now() - draggedAt < 80;
      const handle = e.target.closest('[data-handle]');
      // A tap on a peeking sheet pulls it up, except on a button meant to work right there.
      if (!dragged && !handle && (stop.current !== 'peek' || e.target.closest('[data-tap]'))) return;
      e.preventDefault(); e.stopPropagation();
      if (dragged) return;
      snap(stop.current === 'full' ? 'half' : STOPS[STOPS.indexOf(stop.current) + 1]);
    }, { signal, capture: true });
    return () => gone.abort();
  }, [active, card, heights, snap]);

  return { stop, snap, height: () => heights()[stop.current] };
}
