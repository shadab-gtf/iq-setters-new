"use client";

import { useEffect, useRef, useState, type DragEvent, type ReactNode } from "react";
import { useFieldControl } from "@/website/components/common/forms/Field";
import { cx } from "@/website/components/common/forms/controlStyles";

export interface FileDropProps {
  name: string;
  /** Extensions the picker offers, e.g. [".pdf", ".docx"]. Checking the file is still the form's job. */
  accept: readonly string[];
  value: File | null;
  /** Called with the picked or dropped file, or null when it is removed. */
  onChange: (file: File | null) => void;
  title?: ReactNode;
  hint?: ReactNode;
  disabled?: boolean;
  id?: string;
  required?: boolean;
  "aria-describedby"?: string;
  onBlur?: () => void;
}

const previewUrls = new WeakMap<File, string>();

/** One object URL per file, made on first use and revoked when the file is replaced or removed. */
function previewUrl(file: File) {
  let url = previewUrls.get(file);
  if (!url) {
    url = URL.createObjectURL(file);
    previewUrls.set(file, url);
  }
  return url;
}

function revokePreview(file: File) {
  const url = previewUrls.get(file);
  if (url) URL.revokeObjectURL(url);
  previewUrls.delete(file);
}

export function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const extensionOf = (file: File) => file.name.split(".").pop()?.toUpperCase() ?? "FILE";
const isPdf = (file: File) => file.type === "application/pdf" || /\.pdf$/i.test(file.name);

/**
 * File picker with a drop zone. Click, keyboard (it is a real file input) or drag a file onto it. Once a file is
 * chosen it shows a preview: the first page for a PDF, a file card for anything else, with Replace and Remove.
 * The chosen file is also written back into the input, so a native form submit or FormData includes it.
 */
export function FileDrop({ name, accept, value, onChange, title, hint, disabled, onBlur, ...props }: FileDropProps) {
  const control = useFieldControl(props);
  const inputRef = useRef<HTMLInputElement>(null);
  const depth = useRef(0);
  const previous = useRef<File | null>(null);
  const [dragging, setDragging] = useState(false);

  // Mirror the value into the input, and free the preview of a file that was replaced.
  useEffect(() => {
    const input = inputRef.current;
    if (input && input.files?.[0] !== value) {
      if (value && typeof DataTransfer !== "undefined") {
        const transfer = new DataTransfer();
        transfer.items.add(value);
        input.files = transfer.files;
      } else if (!value) {
        input.value = "";
      }
    }
    if (previous.current && previous.current !== value) revokePreview(previous.current);
    previous.current = value;
  }, [value]);

  function take(files: FileList | null) {
    const file = files?.[0];
    if (file) onChange(file);
  }

  function dragEnter(event: DragEvent) {
    if (disabled || !event.dataTransfer.types.includes("Files")) return;
    event.preventDefault();
    depth.current += 1;
    setDragging(true);
  }

  function dragLeave() {
    depth.current = Math.max(0, depth.current - 1);
    if (depth.current === 0) setDragging(false);
  }

  function drop(event: DragEvent) {
    event.preventDefault();
    depth.current = 0;
    setDragging(false);
    if (!disabled) take(event.dataTransfer.files);
  }

  function remove() {
    onChange(null);
    inputRef.current?.focus();
  }

  const types = accept.map((extension) => extension.replace(".", "").toUpperCase()).join(", ");

  return (
    <div
      data-dragging={dragging || undefined}
      onDragEnter={dragEnter}
      onDragOver={(event) => {
        if (!disabled && event.dataTransfer.types.includes("Files")) event.preventDefault();
      }}
      onDragLeave={dragLeave}
      onDrop={drop}
      className="group/drop relative"
    >
      <input
        {...control}
        ref={inputRef}
        type="file"
        name={name}
        accept={accept.join(",")}
        disabled={disabled}
        onChange={(event) => take(event.target.files)}
        onBlur={onBlur}
        // The browser's "please select a file" bubble would fight the form's own messages.
        required={false}
        aria-required={control.required || undefined}
        className="peer sr-only"
      />

      {value ? (
        <div className="overflow-clip rounded-[var(--figma-radius-10)] border border-(--figma-stat-border) bg-white transition-[opacity,translate,border-color] duration-300 group-data-[dragging]/drop:border-brand-red peer-focus-visible:border-navy starting:translate-y-1 starting:opacity-0 motion-reduce:transition-none">
          {isPdf(value) && (
            <div className="h-[clamp(200px,24vw,300px)] border-b border-(--figma-stat-border) bg-page">
              <object data={`${previewUrl(value)}#toolbar=0&navpanes=0&view=FitH`} type="application/pdf" aria-label={`Preview of ${value.name}`} className="size-full">
                <p className="grid size-full place-items-center p-6 text-center text-[13px] font-light text-muted">
                  This browser cannot show the preview here.
                </p>
              </object>
            </div>
          )}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 p-4">
            <span aria-hidden="true" className="grid h-12 w-10 shrink-0 place-items-center rounded-[var(--figma-radius-6)] bg-red-tint text-[10px] font-medium tracking-[0.5px] text-brand-red-text">
              {extensionOf(value)}
            </span>
            <div className="min-w-0 flex-1 basis-40">
              <p className="truncate text-[14px]/5 font-normal text-ink" title={value.name}>{value.name}</p>
              <p className="mt-0.5 text-[12px]/5 font-light text-muted">
                {formatFileSize(value.size)}
                {!isPdf(value) && " · preview available for PDF files"}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              {isPdf(value) && (
                <a
                  href={previewUrl(value)}
                  target="_blank"
                  rel="noopener"
                  className="rounded-pill px-3 py-2 text-[12px] tracking-[0.5px] text-ink uppercase transition-colors hover:bg-page focus-visible:outline-2 focus-visible:outline-navy"
                >
                  Open<span className="sr-only"> {value.name} in a new tab</span>
                </a>
              )}
              <button
                type="button"
                disabled={disabled}
                onClick={() => inputRef.current?.click()}
                className="cursor-pointer rounded-pill px-3 py-2 text-[12px] tracking-[0.5px] text-ink uppercase transition-colors hover:bg-page focus-visible:outline-2 focus-visible:outline-navy"
              >
                Replace<span className="sr-only"> {value.name}</span>
              </button>
              <button
                type="button"
                disabled={disabled}
                onClick={remove}
                className="cursor-pointer rounded-pill px-3 py-2 text-[12px] tracking-[0.5px] text-brand-red-text uppercase transition-colors hover:bg-red-tint focus-visible:outline-2 focus-visible:outline-navy"
              >
                Remove<span className="sr-only"> {value.name}</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <label
          htmlFor={control.id}
          className={cx(
            "flex min-h-24 cursor-pointer items-center justify-center gap-4 rounded-[var(--figma-radius-10)] border border-dashed border-brand-red bg-white px-5 py-6 text-center transition-[background-color,border-color,box-shadow] duration-300 motion-reduce:transition-none",
            "hover:bg-red-tint/60 group-data-[dragging]/drop:border-solid group-data-[dragging]/drop:bg-red-tint peer-focus-visible:shadow-[0_0_0_3px_var(--figma-red-10)] peer-aria-invalid:bg-red-tint/60",
            disabled && "pointer-events-none opacity-60",
          )}
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="size-6 shrink-0 fill-none stroke-brand-red stroke-[1.6] transition-transform duration-300 group-data-[dragging]/drop:-translate-y-1 motion-reduce:transition-none"
          >
            <path d="M12 15V4m0 0L7.5 8.5M12 4l4.5 4.5M4 14v4.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V14" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-left">
            <span className="block text-[15px]/6 font-normal text-ink">
              <span className="group-data-[dragging]/drop:hidden">{title ?? "Drop a file here or browse"}</span>
              <span className="hidden group-data-[dragging]/drop:inline">Release to attach</span>
            </span>
            <span className="block text-[12px]/5 font-light text-muted">{hint ?? types}</span>
          </span>
        </label>
      )}
    </div>
  );
}
