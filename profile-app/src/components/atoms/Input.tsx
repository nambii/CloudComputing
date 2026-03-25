import { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export default function Input({ className = "", ...props }: InputProps) {
  return (
    <input
      className={[
        "block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm text-sm",
        "focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent",
        "disabled:bg-gray-50 disabled:text-gray-500",
        className,
      ].join(" ")}
      {...props}
    />
  );
}
