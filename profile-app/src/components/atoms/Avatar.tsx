import Image from "next/image";

interface AvatarProps {
  url: string | null;
  name?: string | null;
  size?: number;
}

export default function Avatar({ url, name, size = 128 }: AvatarProps) {
  const initial = name?.charAt(0).toUpperCase();

  return (
    <div
      className="relative rounded-full overflow-hidden bg-indigo-100 flex items-center justify-center flex-shrink-0"
      style={{ width: size, height: size }}
    >
      {url ? (
        <Image
          src={url}
          alt={name ?? "Avatar"}
          fill
          className="object-cover"
          sizes={`${size}px`}
        />
      ) : (
        <span
          className="font-bold text-indigo-600 select-none"
          style={{ fontSize: size * 0.38 }}
        >
          {initial ?? (
            <svg className="w-3/5 h-3/5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
          )}
        </span>
      )}
    </div>
  );
}
