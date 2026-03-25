interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  color?: string;
}

const sizeClasses = {
  sm: "w-4 h-4 border-2",
  md: "w-6 h-6 border-2",
  lg: "w-8 h-8 border-2",
};

export default function Spinner({ size = "md", color = "border-indigo-600" }: SpinnerProps) {
  return (
    <div
      className={[
        "rounded-full border-t-transparent animate-spin",
        sizeClasses[size],
        color,
      ].join(" ")}
      role="status"
      aria-label="Loading"
    />
  );
}
