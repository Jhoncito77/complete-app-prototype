import { Star } from "lucide-react";
import { useRef, type KeyboardEvent } from "react";
import { formatShortDate } from "@/lib/petcare/format";
import type { RatingSummary as Summary } from "@/lib/petcare/store";
import type { Review } from "@/lib/petcare/types";
import { cn } from "@/lib/utils";

const fmt = (n: number) =>
  n.toLocaleString("es-CO", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const RATING_LABELS = ["", "Malo", "Regular", "Bueno", "Muy bueno", "Excelente"];

/** Read-only stars. The number is always shown as text too, never only the icons. */
export function RatingStars({
  value,
  className,
}: {
  value: number;
  className?: string | undefined;
}) {
  return (
    <span
      className={cn("inline-flex items-center gap-0.5", className)}
      role="img"
      aria-label={`${fmt(value)} de 5 estrellas`}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          aria-hidden
          className={cn(
            "size-4",
            i <= Math.round(value) ? "fill-warning text-warning" : "text-muted-foreground/40",
          )}
        />
      ))}
    </span>
  );
}

/** "★ 4,5 · 2 reseñas" or "Sin reseñas". */
export function RatingSummary({
  rating,
  className,
}: {
  rating: Summary;
  className?: string | undefined;
}) {
  if (rating.average == null) {
    return <span className={cn("text-sm text-muted-foreground", className)}>Sin reseñas</span>;
  }
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-sm", className)}>
      <Star className="size-4 fill-warning text-warning" aria-hidden />
      <span className="font-semibold text-foreground">{fmt(rating.average)}</span>
      <span className="text-muted-foreground">
        · {rating.count} {rating.count === 1 ? "reseña" : "reseñas"}
      </span>
    </span>
  );
}

/** Accessible star picker (radiogroup: arrows move, Tab leaves). */
export function RatingInput({
  id,
  value,
  onChange,
  invalid,
}: {
  id: string;
  value: number;
  onChange: (v: number) => void;
  invalid?: boolean | undefined;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKey(e: KeyboardEvent, i: number) {
    const next =
      e.key === "ArrowRight" || e.key === "ArrowUp"
        ? i + 1
        : e.key === "ArrowLeft" || e.key === "ArrowDown"
          ? i - 1
          : 0;
    if (!next || next < 1 || next > 5) return;
    e.preventDefault();
    onChange(next);
    refs.current[next]?.focus();
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div
        id={id}
        role="radiogroup"
        aria-label="Calificación"
        aria-invalid={invalid || undefined}
        className="flex gap-1"
      >
        {[1, 2, 3, 4, 5].map((i) => (
          <button
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={value === i}
            aria-label={`${i} ${i === 1 ? "estrella" : "estrellas"} · ${RATING_LABELS[i]}`}
            tabIndex={value === i || (value === 0 && i === 1) ? 0 : -1}
            onClick={() => onChange(i)}
            onKeyDown={(e) => onKey(e, i)}
            className="rounded-md p-1 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Star
              className={cn(
                "size-7",
                i <= value ? "fill-warning text-warning" : "text-muted-foreground/50",
              )}
              aria-hidden
            />
          </button>
        ))}
      </div>
      <span className="text-sm font-medium text-muted-foreground" aria-live="polite">
        {value ? RATING_LABELS[value] : "Sin calificar"}
      </span>
    </div>
  );
}

export function ReviewList({
  reviews,
  serviceName,
}: {
  reviews: Review[];
  serviceName?: ((r: Review) => string | undefined) | undefined;
}) {
  return (
    <ul className="divide-y divide-border">
      {reviews.map((r) => (
        <li key={r.id} className="py-4 first:pt-0 last:pb-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-semibold">{r.ownerName}</p>
            <p className="text-xs text-muted-foreground">{formatShortDate(r.createdAt)}</p>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <RatingStars value={r.rating} />
            <span className="text-sm font-medium">{r.rating}/5</span>
            {serviceName?.(r) && (
              <span className="text-xs text-muted-foreground">· {serviceName(r)}</span>
            )}
          </div>
          {r.comment && <p className="mt-2 text-sm text-muted-foreground">{r.comment}</p>}
        </li>
      ))}
    </ul>
  );
}
