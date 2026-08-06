const DOTS = [
  { top: "8%", left: "12%", size: 22, delay: 0, duration: 3.2 },
  { top: "18%", left: "34%", size: 14, delay: 0.6, duration: 2.6 },
  { top: "6%", left: "58%", size: 30, delay: 1.4, duration: 3.6 },
  { top: "24%", left: "78%", size: 18, delay: 0.2, duration: 2.9 },
  { top: "40%", left: "22%", size: 26, delay: 2, duration: 3.1 },
  { top: "48%", left: "68%", size: 16, delay: 1.1, duration: 2.7 },
  { top: "60%", left: "42%", size: 20, delay: 2.6, duration: 3.4 },
  { top: "14%", left: "90%", size: 24, delay: 1.8, duration: 3 },
  { top: "70%", left: "12%", size: 15, delay: 0.9, duration: 2.5 },
  { top: "78%", left: "82%", size: 28, delay: 2.3, duration: 3.3 },
  { top: "34%", left: "6%", size: 12, delay: 1.5, duration: 2.4 },
  { top: "54%", left: "90%", size: 20, delay: 0.4, duration: 3.2 },
  { top: "84%", left: "34%", size: 16, delay: 1.9, duration: 2.8 },
  { top: "10%", left: "48%", size: 12, delay: 2.8, duration: 2.6 },
  { top: "62%", left: "58%", size: 22, delay: 0.7, duration: 3.5 },
  { top: "88%", left: "60%", size: 18, delay: 1.3, duration: 2.9 },
];

export default function PopDots() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {DOTS.map((dot, i) => (
        <span
          key={i}
          className="pop-dot absolute rounded-full bg-brand-pink"
          style={{
            top: dot.top,
            left: dot.left,
            width: dot.size,
            height: dot.size,
            animationDelay: `${dot.delay}s`,
            animationDuration: `${dot.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
