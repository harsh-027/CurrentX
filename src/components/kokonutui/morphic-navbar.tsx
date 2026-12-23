import { motion } from "motion/react";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";

export type MorphicNavItem = {
  name: string;
  path: string;
  onNavigate: () => void;
};

type MorphicNavbarProps = {
  items: MorphicNavItem[];
  activePath: string;
  className?: string;
  compact?: boolean;
  brand?: ReactNode;
  actions?: ReactNode;
  megaMenu?: (path: string) => ReactNode;
};

export default function MorphicNavbar({ items, activePath, className = "", compact = false, brand, actions, megaMenu }: MorphicNavbarProps) {
  const [isFolded, setIsFolded] = useState(false);
  const [scrubPath, setScrubPath] = useState<string | null>(null);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const closeTimer = useRef<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ active: false, startX: 0, lastX: 0, lastTime: 0, velocity: 0 });

  const active = scrubPath ?? activePath;
  const selected = items.find((item) => item.path === active) ?? items[0];

  const cancelClose = () => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setHoveredPath(null), 140);
  };

  useEffect(() => {
    if (!compact) return;
    const onScroll = () => setIsFolded(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [compact]);

  const itemAtPoint = (clientX: number) => {
    const track = trackRef.current;
    if (!track) return null;
    const elements = Array.from(track.querySelectorAll<HTMLElement>("[data-morphic-item]"));
    let nearest: { path: string; distance: number } | null = null;
    for (const element of elements) {
      const box = element.getBoundingClientRect();
      const distance = Math.abs(clientX - (box.left + box.width / 2));
      if (!nearest || distance < nearest.distance) {
        nearest = { path: element.dataset.morphicItem ?? "", distance };
      }
    }
    return nearest?.path || null;
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (isFolded) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointerRef.current = {
      active: true,
      startX: event.clientX,
      lastX: event.clientX,
      lastTime: performance.now(),
      velocity: 0,
    };
    setScrubPath(itemAtPoint(event.clientX));
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!pointerRef.current.active || isFolded) return;
    const now = performance.now();
    const elapsed = Math.max(now - pointerRef.current.lastTime, 1);
    pointerRef.current.velocity = (event.clientX - pointerRef.current.lastX) / elapsed;
    pointerRef.current.lastX = event.clientX;
    pointerRef.current.lastTime = now;
    setScrubPath(itemAtPoint(event.clientX));
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!pointerRef.current.active || isFolded) return;
    pointerRef.current.active = false;
    const currentIndex = Math.max(items.findIndex((item) => item.path === (scrubPath ?? activePath)), 0);
    const direction = Math.abs(pointerRef.current.velocity) > 0.55 ? (pointerRef.current.velocity > 0 ? 1 : -1) : 0;
    const projectedIndex = Math.min(Math.max(currentIndex + direction, 0), items.length - 1);
    const targetPath = direction ? items[projectedIndex].path : itemAtPoint(event.clientX) ?? activePath;
    const target = items.find((item) => item.path === targetPath) ?? selected;
    setScrubPath(null);
    target?.onNavigate();
  };

  return (
    <motion.div
      layout
      className={`relative select-none ${className}`}
      initial={false}
      animate={{ width: isFolded ? 54 : "auto" }}
      transition={{ type: "spring", stiffness: 420, damping: 34 }}
    >
      {isFolded ? (
        <button
          type="button"
          aria-label={`Open navigation, current section ${selected?.name ?? "Home"}`}
          className="grid size-11 place-items-center rounded-full bg-surface px-3 text-xs font-medium text-fg shadow-[0_8px_30px_rgb(0_0_0/0.08)] ring-1 ring-line/60"
          onClick={() => setIsFolded(false)}
        >
          {selected?.name.slice(0, 1)}
        </button>
      ) : (
        <div
          ref={trackRef}
          role="navigation"
          aria-label="Primary"
          className="flex items-center gap-1 rounded-full bg-surface/90 p-1 shadow-[0_8px_30px_rgb(0_0_0/0.08)] ring-1 ring-line/60 backdrop-blur-xl"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          {brand ? (
            <div className="shrink-0 px-3" onPointerDown={(event) => event.stopPropagation()}>
              {brand}
            </div>
          ) : null}
          {items.map((item) => {
            const isActive = item.path === active;
            return (
              <div key={item.path} className="relative" onMouseEnter={() => { cancelClose(); setHoveredPath(item.path); }} onMouseLeave={scheduleClose}>
                <button
                  type="button"
                  data-morphic-item={item.path}
                  aria-current={isActive ? "page" : undefined}
                  aria-haspopup={megaMenu ? "menu" : undefined}
                  aria-expanded={megaMenu ? hoveredPath === item.path : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-xs font-medium transition-colors duration-200 sm:px-4 ${
                    isActive ? "text-bg" : "text-muted hover:text-fg"
                  }`}
                  onFocus={() => { cancelClose(); setHoveredPath(item.path); }}
                  onBlur={scheduleClose}
                  onClick={(event) => {
                    event.stopPropagation();
                    item.onNavigate();
                  }}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="currentx-morphic-active"
                      className="absolute inset-0 rounded-full bg-fg"
                      transition={{ type: "spring", stiffness: 460, damping: 34 }}
                    />
                  ) : null}
                  <span className="relative z-10">{item.name}</span>
                </button>
              </div>
            );
          })}
          {actions ? (
            <div className="ml-1 flex shrink-0 items-center gap-1" onPointerDown={(event) => event.stopPropagation()}>
              {actions}
            </div>
          ) : null}
        </div>
      )}
      {megaMenu && hoveredPath ? (
        <motion.div
          initial={{ opacity: 0, y: -8, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
          className="absolute top-[calc(100%+0.75rem)] left-1/2 z-50 w-[min(64rem,calc(100vw-2rem))] -translate-x-1/2"
          role="menu"
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
        >
          {megaMenu(hoveredPath)}
        </motion.div>
      ) : null}
    </motion.div>
  );
}
