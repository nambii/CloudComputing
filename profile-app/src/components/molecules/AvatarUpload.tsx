"use client";

import { useState, useRef } from "react";
import Avatar from "@/components/atoms/Avatar";
import Spinner from "@/components/atoms/Spinner";
import { createClient } from "@/lib/supabase/client";

interface AvatarUploadProps {
  uid: string;
  url: string | null;
  name?: string | null;
  onUpload: (url: string) => void;
}

export default function AvatarUpload({ uid, url, name, onUpload }: AvatarUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError("File size must be under 5MB");
      return;
    }
    if (!file.type.startsWith("image/")) {
      setError("Please select an image file");
      return;
    }

    setUploading(true);
    setError(null);

    const supabase = createClient();
    const fileExt = file.name.split(".").pop();
    const filePath = `${uid}/avatar.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from("avatars")
      .upload(filePath, file, { upsert: true });

    if (uploadError) {
      setError(uploadError.message);
      setUploading(false);
      return;
    }

    const { data } = supabase.storage.from("avatars").getPublicUrl(filePath);
    onUpload(data.publicUrl);
    setUploading(false);
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
        className="relative rounded-full border-4 border-white shadow-md hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        aria-label="Upload profile photo"
      >
        <Avatar url={url} name={name} size={128} />
        {uploading && (
          <div className="absolute inset-0 rounded-full bg-black/40 flex items-center justify-center">
            <Spinner size="lg" color="border-white" />
          </div>
        )}
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
        disabled={uploading}
      />

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
        className="text-sm text-indigo-600 hover:text-indigo-700 font-medium disabled:opacity-50"
      >
        {uploading ? "Uploading..." : url ? "Change photo" : "Upload photo"}
      </button>

      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
