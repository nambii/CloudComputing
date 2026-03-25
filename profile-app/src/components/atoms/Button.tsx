import { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  loading?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-500 border-transparent shadow-sm",
  secondary:
    "bg-white text-gray-700 hover:bg-gray-50 focus:ring-indigo-500 border-gray-300 shadow-sm",
  ghost:
    "bg-transparent text-indigo-600 hover:text-indigo-700 border-transparent focus:ring-indigo-500",
};

export default function Button({
  variant = "primary",
  loading = false,
  disabled,
  children,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={[
        "inline-flex items-center justify-center px-4 py-2 border rounded-lg text-sm font-medium",
        "focus:outline-none focus:ring-2 focus:ring-offset-2",
        "transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
        variantClasses[variant],
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </button>
  );
}
