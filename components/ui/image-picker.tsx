"use client";

import { useRef } from "react";
import { ImagePlus, RotateCcw, Upload } from "lucide-react";

interface ImagePickerCardProps {
  label: string;
  value: string;
  defaultValue?: string;
  onChange: (nextUrl: string) => void;
  uploadLabel?: string;
  resetLabel?: string;
  presets?: Array<{ label: string; url: string }>;
  circular?: boolean;
}

export function ImagePickerCard({
  label,
  value,
  defaultValue,
  onChange,
  uploadLabel = "Upload Image",
  resetLabel = "Reset",
  presets,
  circular = false,
}: ImagePickerCardProps) {
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-w-0 rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-slate-800">{label}</span>
        <div className="flex items-center gap-1.5">
          {defaultValue !== undefined && value !== defaultValue && (
            <button
              type="button"
              onClick={() => onChange(defaultValue)}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>{resetLabel}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-[11px] font-bold text-white shadow-xs hover:bg-emerald-700 cursor-pointer"
          >
            <Upload className="h-3 w-3" />
            <span>{uploadLabel}</span>
          </button>
        </div>
      </div>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        onChange={handleFile}
        className="hidden"
      />

      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div
          className={`relative flex shrink-0 items-center justify-center overflow-hidden border border-slate-200 bg-white ${
            circular ? "h-16 w-16 rounded-full" : "h-24 w-full sm:w-36 rounded-xl"
          }`}
        >
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt={label}
              className="h-full w-full object-cover"
            />
          ) : (
            <ImagePlus className="h-6 w-6 text-slate-300" />
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <input
            type="text"
            dir="ltr"
            value={value.startsWith("data:") ? "Uploaded custom image" : value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/images/..."
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-[11px] text-slate-700 focus:border-emerald-500 focus:outline-none"
          />

          {presets && presets.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {presets.map((p) => (
                <button
                  key={p.url}
                  type="button"
                  onClick={() => onChange(p.url)}
                  className={`rounded-lg px-2 py-1 text-[10px] font-semibold transition cursor-pointer ${
                    value === p.url
                      ? "bg-slate-950 text-white"
                      : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-emerald-50"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
