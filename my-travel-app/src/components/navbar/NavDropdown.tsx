"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { tourCategories } from "./navData";

interface NavDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onToggle: () => void;
}

export function NavDropdown({ isOpen, onClose, onToggle }: NavDropdownProps) {
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full transition-all duration-200 ${
          isOpen
            ? "bg-stone-100 text-stone-900 shadow-inner"
            : "text-stone-700 hover:text-stone-950 hover:bg-stone-100/60"
        }`}
      >
        <span>Tours & Experiences</span>
        <svg
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-stone-900" : "text-stone-500"
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Glassmorphic Flyout Mega Menu */}
      {isOpen && (
        <div
          className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[880px] max-w-[calc(100vw-2rem)] rounded-3xl bg-white/85 backdrop-blur-2xl backdrop-saturate-150 border border-white/60 shadow-[0_20px_50px_rgba(0,0,0,0.12)] p-7 z-50 animate-in fade-in zoom-in-95 duration-150"
          role="menu"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tourCategories.map((category) => (
              <div key={category.title} className="flex flex-col">
                <div className="border-b border-stone-200/60 pb-2.5 mb-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                    {category.title}
                  </h3>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    {category.subtitle}
                  </p>
                </div>

                <div className="space-y-1">
                  {category.items.map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={onClose}
                      className="group block p-2.5 rounded-xl hover:bg-white/90 hover:shadow-sm border border-transparent hover:border-stone-200/60 transition-all"
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="text-xs font-bold text-stone-800 group-hover:text-emerald-800 transition-colors">
                          {item.title}
                        </span>
                        {item.badge && (
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-100">
                            {item.badge}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 mt-1 text-[11px] text-stone-500">
                        <span className="font-semibold text-stone-700">
                          {item.duration}
                        </span>
                        <span>·</span>
                        <span className="truncate">{item.description}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Custom Route Bar */}
          <div className="mt-6 pt-4 border-t border-stone-200/60 flex items-center justify-between text-xs text-stone-600">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Tailor-made itineraries crafted directly by Praneeth</span>
            </div>
            <Link
              href="/tours"
              onClick={onClose}
              className="font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1"
            >
              <span>Explore all tours →</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
