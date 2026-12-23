import { useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

const views = [
  { id: "before", label: "Before", position: 100 },
  { id: "split", label: "Split", position: 50 },
  { id: "after", label: "After", position: 0 },
] as const;

const improvements = [
  {
    title: "A mobile-ready homepage",
    copy: "The dated 2005 table layout gives way to a modern homepage built for phones.",
  },
  {
    title: "Food, hours, and prices up front",
    copy: "Editorial photography, Open Daily 11am–10pm, and priced featured dish cards replace the small plate photo and buried details.",
  },
  {
    title: "Order Online, not a PDF",
    copy: "One-tap Order Online buttons replace the downloadable PDF menu.",
  },
];

function activeView(position: number) {
  if (position >= 92) return "before";
  if (position <= 8) return "after";
  return "split";
}

export function BeforeAfter() {
  const [position, setPosition] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const start = useRef({ x: 0, y: 0 });
  const axis = useRef<"undecided" | "horizontal" | "vertical">("undecided");
  const labelId = useId();
  const current = activeView(position);

  const updateFromClientX = (clientX: number) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, next)));
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    axis.current = event.pointerType === "touch" ? "undecided" : "horizontal";
    start.current = { x: event.clientX, y: event.clientY };
    if (axis.current === "horizontal") {
      event.currentTarget.setPointerCapture(event.pointerId);
      updateFromClientX(event.clientX);
    }
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    if (axis.current === "undecided") {
      const dx = Math.abs(event.clientX - start.current.x);
      const dy = Math.abs(event.clientY - start.current.y);
      if (dy > 10 && dy > dx) {
        axis.current = "vertical";
        dragging.current = false;
        return;
      }
      if (dx > 8) {
        axis.current = "horizontal";
        event.currentTarget.setPointerCapture(event.pointerId);
      } else {
        return;
      }
    }
    if (axis.current !== "horizontal") return;
    updateFromClientX(event.clientX);
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    dragging.current = false;
    axis.current = "undecided";
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setPosition((value) => Math.max(0, value - 4));
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setPosition((value) => Math.min(100, value + 4));
    }
    if (event.key === "Home") {
      event.preventDefault();
      setPosition(100);
    }
    if (event.key === "End") {
      event.preventDefault();
      setPosition(0);
    }
  };

  return (
    <div className="ba">
      <div className="ba-toolbar">
        <p className="ba-pill" id={labelId}>
          BEFORE / AFTER
        </p>
        <div className="ba-toggles" role="group" aria-label="Comparison view">
          {views.map((view) => (
            <button
              key={view.id}
              type="button"
              className={current === view.id ? "is-active" : ""}
              aria-pressed={current === view.id}
              onClick={() => setPosition(view.position)}
            >
              {view.label}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={frameRef}
        className="ba-frame"
        role="slider"
        tabIndex={0}
        aria-labelledby={labelId}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(position)} percent before`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
      >
        <img
          className="ba-image"
          src="/assets/agave-stone-after.jpg"
          alt="After: modern Agave and Stone Cantina homepage with wood-fired tacos, Order Online, daily hours, and priced featured dishes"
          draggable={false}
        />
        <div className="ba-before-layer" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <img
            className="ba-image"
            src="/assets/agave-stone-before.jpg"
            alt="Before: dated 2005 Agave and Stone Cantina website with an HTML table layout and a downloadable PDF menu"
            draggable={false}
          />
        </div>
        <div className="ba-handle" style={{ left: `${position}%` }} aria-hidden="true">
          <span className="ba-line" />
          <span className="ba-knob">
            <span />
            <span />
          </span>
        </div>
        {position > 6 && <span className="ba-tag ba-tag-before">BEFORE</span>}
        {position < 94 && <span className="ba-tag ba-tag-after">AFTER</span>}
      </div>

      <p className="ba-hint">Drag the handle, or use Before, Split, and After.</p>
      <p className="concept-note">Agave &amp; Stone Cantina · Mesa, AZ</p>

      <div className="improved">
        <p className="eyebrow">WHAT IMPROVED</p>
        <ul>
          {improvements.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong>
              <span>{item.copy}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
