type Props = { className?: string; direction?: "right" | "up-right" | "down" | "left" };

const rotation = { right: 0, "up-right": -45, down: 90, left: 180 };

export function Arrow({ className = "size-4", direction = "right" }: Props) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden
      className={className}
      style={{ transform: `rotate(${rotation[direction]}deg)` }}
    >
      <path d="M3 10h13M11 4.5 16.5 10 11 15.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}
