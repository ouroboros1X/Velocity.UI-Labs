"use client";

import React, { useRef, useState } from "react";
import { FileText, UploadCloud, X } from "lucide-react";

export interface DropzoneFile {
  name: string;
  sizeKb: number;
}

export interface DropzoneUploaderProps {
  className?: string;
}

export function DropzoneUploader({ className = "" }: DropzoneUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState<DropzoneFile[]>([{ name: "tokens.json", sizeKb: 14 }]);

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const next = Array.from(list).map((f) => ({
      name: f.name,
      sizeKb: Math.max(1, Math.round(f.size / 1024)),
    }));
    setFiles((prev) => [...prev, ...next]);
  };

  return (
    <div className={`w-full max-w-sm space-y-2.5 rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          addFiles(e.dataTransfer.files);
        }}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-5 text-center transition ${
          dragging
            ? "border-indigo-500 bg-indigo-500/10"
            : "border-zinc-200 bg-zinc-50 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900"
        }`}
      >
        <UploadCloud className="h-6 w-6 text-indigo-500" />
        <span className="mt-2 font-semibold text-zinc-900 dark:text-zinc-100">Drop files or click to browse</span>
        <span className="mt-0.5 text-[11px] text-zinc-500">JSON, TSX, or SVG up to 5 MB</span>
        <input
          ref={inputRef}
          type="file"
          multiple
          className="hidden"
          onChange={(e) => addFiles(e.target.files)}
        />
      </div>

      {files.length > 0 && (
        <div className="space-y-1">
          {files.map((f, idx) => (
            <div
              key={`${f.name}-${idx}`}
              className="flex items-center justify-between rounded-lg border border-zinc-200 px-2.5 py-1.5 dark:border-zinc-800"
            >
              <span className="inline-flex items-center gap-2 truncate font-mono text-[11px] text-zinc-700 dark:text-zinc-300">
                <FileText className="h-3.5 w-3.5 text-zinc-400" />
                {f.name}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-zinc-400">{f.sizeKb} KB</span>
                <button
                  type="button"
                  aria-label={`Remove ${f.name}`}
                  onClick={() => setFiles((p) => p.filter((_, i) => i !== idx))}
                  className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
