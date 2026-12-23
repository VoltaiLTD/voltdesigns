"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import type { MaterialItem } from "@/lib/materials";

export default function GridClient({
  group,
  items,
  title,
  description,
}: {
  group: "acp" | "wpc" | "acoustic";
  items: MaterialItem[];
  title: string;
  description: string;
}) {
  const [selected, setSelected] = useState<string[]>([]);
  const [activeItem, setActiveItem] = useState<MaterialItem | null>(null);

  const groupLabel = title;

  // Close modal with Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function toggleSelect(name: string) {
    setSelected((prev) =>
      prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]
    );
  }

  const quoteHref =
    selected.length > 0
      ? `/get-a-quote?images=${selected.map(encodeURIComponent).join(",")}`
      : "/get-a-quote";

  return (
    <>
      {/* Floating Quote Bar when items are selected */}
      {selected.length > 0 && (
        <div className="sticky top-4 z-30 mb-6 flex items-center justify-between rounded-xl border border-amber-400/50 bg-black/80 px-4 py-3 backdrop-blur-md">
          <span className="text-sm text-white">
            <strong>{selected.length}</strong> material
            {selected.length > 1 ? "s" : ""} selected for quote
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSelected([])}
              className="text-xs text-white/70 hover:text-white underline"
            >
              Clear
            </button>
            <Link
              href={quoteHref}
              className="rounded-lg bg-amber-500 px-4 py-1.5 text-sm font-medium text-black hover:bg-amber-400 transition"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      )}

      {/* Materials Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {items.map((item) => {
          const isPicked = selected.includes(item.name);
          return (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className={`group cursor-pointer rounded-2xl overflow-hidden border bg-white/5 transition hover:border-amber-400/70 ${
                isPicked ? "border-amber-400 ring-2 ring-amber-400/40" : "border-white/15"
              }`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.name}
                  fill
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
              </div>

              <div className="p-3 flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-medium text-white leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-xs text-white/60 mt-0.5">{groupLabel}</p>
                </div>

                {/* Select button won't open the modal */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSelect(item.name);
                  }}
                  className={`shrink-0 rounded-lg border px-2.5 py-1 text-xs transition ${
                    isPicked
                      ? "border-amber-400 bg-amber-500/20 text-amber-200"
                      : "border-white/20 bg-white/5 text-white/80 hover:bg-white/15"
                  }`}
                >
                  {isPicked ? "Selected" : "Select"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Expanded Material Detail Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-neutral-950 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveItem(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 z-10 rounded-full bg-black/60 px-3 py-1 text-sm text-white hover:bg-black"
            >
              ✕
            </button>

            <div className="grid md:grid-cols-2">
              <div className="relative aspect-square w-full bg-black">
                <Image
                  src={activeItem.src}
                  alt={activeItem.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-6 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <span className="inline-block rounded-full border border-amber-400/40 bg-amber-500/10 px-3 py-1 text-xs text-amber-200 uppercase tracking-wide">
                    {activeItem.group}
                  </span>
                  <h2 className="text-2xl font-semibold text-white">
                    {activeItem.name}
                  </h2>
                  <p className="text-sm text-white/75 leading-relaxed">
                    {activeItem.group === "acp"
                      ? "Aluminium Composite Panel finish suitable for exterior cladding, facades, signage, and interior feature walls."
                      : activeItem.group === "wpc"
                      ? "Wood-Plastic Composite panel designed for modern interior walls, ceilings, and decorative acoustic slat accents."
                      : "Architectural acoustic panel engineered for echo control, sound absorption, and speech clarity."}
                  </p>

                  <div className="pt-2 border-t border-white/10 space-y-1.5 text-sm text-white/80">
                    <div className="flex justify-between">
                      <span className="text-white/50">Category</span>
                      <span>{groupLabel}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/50">Finish Code</span>
                      <span>{activeItem.id.toUpperCase()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/50">Supply</span>
                      <span>Delivery or Full Installation</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href={`/get-a-quote?images=${encodeURIComponent(activeItem.name)}`}
                    className="flex-1 text-center rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-medium text-black hover:bg-amber-400 transition"
                  >
                    Request a Quote
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleSelect(activeItem.name)}
                    className="rounded-xl border border-white/20 px-4 py-2.5 text-sm text-white hover:bg-white/10 transition"
                  >
                    {selected.includes(activeItem.name) ? "Remove" : "Add to Quote"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
