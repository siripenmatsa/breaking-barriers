import { useEffect, useRef, useState } from "react";
import { Minus, Plus, RotateCcw } from "lucide-react";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ctrl =
  "flex size-12 items-center justify-center rounded-full bg-primary-foreground text-foreground shadow-lg hover:bg-accent";

// Image viewer: scroll or +/- to zoom, drag to pan, pinch on touchscreens.
export default function ZoomPane({ src, alt, onBackdrop }) {
  const [view, setView] = useState({ s: 1, x: 0, y: 0 });
  const box = useRef(null);
  const pts = useRef(new Map());
  const moved = useRef(false);

  const zoomBy = (f) =>
    setView((v) => {
      const s = clamp(v.s * f, 1, 6);
      return s === 1 ? { s: 1, x: 0, y: 0 } : { ...v, s };
    });

  useEffect(() => {
    const el = box.current;
    const onWheel = (e) => {
      e.preventDefault();
      zoomBy(Math.exp(-e.deltaY * 0.002));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const down = (e) => {
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    moved.current = false;
  };
  const move = (e) => {
    const prev = pts.current.get(e.pointerId);
    if (!prev) return;
    const cur = { x: e.clientX, y: e.clientY };
    if (pts.current.size === 2) {
      const other = [...pts.current.entries()].find(([id]) => id !== e.pointerId)[1];
      const d0 = Math.hypot(prev.x - other.x, prev.y - other.y);
      const d1 = Math.hypot(cur.x - other.x, cur.y - other.y);
      if (d0 > 0) zoomBy(d1 / d0);
      moved.current = true;
    } else if (cur.x !== prev.x || cur.y !== prev.y) {
      moved.current = true;
      const dx = cur.x - prev.x;
      const dy = cur.y - prev.y;
      setView((v) => (v.s > 1 ? { ...v, x: v.x + dx, y: v.y + dy } : v));
    }
    pts.current.set(e.pointerId, cur);
  };
  const up = (e) => {
    const tap = !moved.current && pts.current.size === 1;
    pts.current.delete(e.pointerId);
    if (tap && e.target === box.current) onBackdrop();
  };

  return (
    <div
      ref={box}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onDoubleClick={() => setView((v) => (v.s > 1 ? { s: 1, x: 0, y: 0 } : { ...v, s: 2.5 }))}
      className="relative flex min-h-0 flex-1 touch-none items-center justify-center overflow-hidden p-3"
    >
      <img
        src={src}
        alt={alt}
        draggable={false}
        style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.s})` }}
        className={`max-h-full max-w-full select-none object-contain ${view.s > 1 ? "cursor-grab" : "cursor-zoom-in"}`}
      />
      <div className="absolute bottom-3 right-3 flex gap-2">
        <button type="button" className={ctrl} onClick={() => zoomBy(1.5)} aria-label="Zoom in">
          <Plus className="size-5" />
        </button>
        <button type="button" className={ctrl} onClick={() => zoomBy(1 / 1.5)} aria-label="Zoom out">
          <Minus className="size-5" />
        </button>
        <button type="button" className={ctrl} onClick={() => setView({ s: 1, x: 0, y: 0 })} aria-label="Reset zoom">
          <RotateCcw className="size-5" />
        </button>
      </div>
    </div>
  );
}