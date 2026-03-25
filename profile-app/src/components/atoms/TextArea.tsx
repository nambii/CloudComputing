import { TextareaHTMLAttributes } from "react";

type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export default function TextArea({ className = "", ...props }: TextAreaProps) {
  return (
    <textarea
      className={[
        "block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm text-sm",
        "focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent",
        "resize-none disabled:bg-gray-50 disabled:text-gray-500",
        className,
      ].join(" ")}
      {...props}
    />
  );
}
