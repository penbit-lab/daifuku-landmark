import type { CSSProperties, ReactNode } from "react";

type Layer = { stroke: string; color: string };

const DEFAULT_LAYERS: Layer[] = [
  { stroke: "0.16em", color: "var(--color-brand-outline-yellow)" },
  { stroke: "0.1em", color: "var(--color-brand-outline-pink)" },
  { stroke: "0.045em", color: "#ffffff" },
];

export default function LayeredText({
  children,
  className = "",
  layers = DEFAULT_LAYERS,
  fillColor = "var(--color-brand-ink)",
  animatedGradient = false,
}: {
  children: ReactNode;
  className?: string;
  layers?: Layer[];
  fillColor?: string;
  /** 塗りの文字色を虹のようなグラデーションでゆっくり変化させる */
  animatedGradient?: boolean;
}) {
  return (
    <span className={`relative inline-block ${className}`}>
      {layers.map((layer, i) => (
        <span
          key={i}
          aria-hidden
          className="pointer-events-none absolute top-0 left-0 select-none"
          style={
            {
              WebkitTextStroke: `${layer.stroke} ${layer.color}`,
              color: layer.color,
            } as CSSProperties
          }
        >
          {children}
        </span>
      ))}
      <span
        className={`relative ${animatedGradient ? "text-gradient-anim" : ""}`}
        style={animatedGradient ? undefined : { color: fillColor }}
      >
        {children}
      </span>
    </span>
  );
}
