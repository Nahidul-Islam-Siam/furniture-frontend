"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import { ChevronDown, Search, Check, Plus } from "lucide-react";

export interface SearchableOption {
  value: string;
  label: string;
  keywords?: string;
}

interface SearchableLocationSelectProps {
  value: string;
  options: SearchableOption[];
  onChange: (val: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  allowCustom?: boolean;
}

export const SearchableLocationSelect: React.FC<SearchableLocationSelectProps> = ({
  value,
  options,
  onChange,
  placeholder = "Select...",
  searchPlaceholder = "Type to search...",
  allowCustom = false,
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    const timer = setTimeout(() => inputRef.current?.focus(), 30);
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) ||
        opt.value.toLowerCase().includes(q) ||
        (opt.keywords && opt.keywords.toLowerCase().includes(q))
    );
  }, [options, query]);

  const selectedLabel =
    options.find((o) => o.value === value)?.label || value || placeholder;

  const trimmedQuery = query.trim();
  const hasExactMatch = filtered.some(
    (o) =>
      o.value.toLowerCase() === trimmedQuery.toLowerCase() ||
      o.label.toLowerCase() === trimmedQuery.toLowerCase()
  );

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-neutral-200 bg-white text-left flex items-center justify-between gap-2 focus:outline-none focus:ring-2 focus:ring-black transition cursor-pointer"
      >
        <span className="truncate text-neutral-900">{selectedLabel}</span>
        <ChevronDown
          className={`w-4 h-4 text-neutral-500 shrink-0 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute z-40 mt-1.5 w-full bg-white border border-neutral-200 rounded-xl shadow-xl overflow-hidden">
          <div className="p-2 border-b border-neutral-100 bg-neutral-50 flex items-center gap-2">
            <Search className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full bg-transparent text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
            />
          </div>

          <div className="max-h-60 overflow-y-auto py-1">
            {filtered.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`w-full px-3.5 py-2 text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-neutral-900 text-white font-medium"
                      : "text-neutral-700 hover:bg-neutral-100"
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                </button>
              );
            })}

            {filtered.length === 0 && !allowCustom && (
              <div className="px-3.5 py-3 text-xs text-neutral-400 text-center">
                No matching location found
              </div>
            )}

            {allowCustom && trimmedQuery && !hasExactMatch && (
              <button
                type="button"
                onClick={() => {
                  onChange(trimmedQuery);
                  setOpen(false);
                }}
                className="w-full px-3.5 py-2.5 text-left text-xs sm:text-sm text-sky-700 font-semibold bg-sky-50 hover:bg-sky-100 flex items-center gap-1.5 border-t border-sky-100 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 shrink-0" />
                <span>Use custom area: &ldquo;{trimmedQuery}&rdquo;</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
