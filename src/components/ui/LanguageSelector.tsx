import { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/i18n/useLanguage";
import type { Language } from "@/i18n/translations";
import { Globe, ChevronDown, Check } from "lucide-react";

interface LanguageSelectorProps {
  variant?: "dropdown" | "pills";
  className?: string;
}

export default function LanguageSelector({ variant = "dropdown", className = "" }: LanguageSelectorProps) {
  const { language, setLanguage, options } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentOption = options.find((opt) => opt.code === language) || options[0];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  if (variant === "pills") {
    return (
      <div className={`flex flex-wrap items-center gap-1.5 ${className}`}>
        {options.map((option) => {
          const isActive = option.code === language;
          return (
            <button
              key={option.code}
              type="button"
              onClick={() => setLanguage(option.code)}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
                isActive
                  ? "bg-accent text-accent-foreground font-semibold shadow-sm"
                  : "bg-[color-mix(in_srgb,var(--foreground)_8%,transparent)] text-muted-foreground hover:bg-[color-mix(in_srgb,var(--foreground)_14%,transparent)] hover:text-foreground"
              }`}
            >
              <span>{option.flag}</span>
              <span>{option.nativeName}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div ref={dropdownRef} className={`relative inline-block ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label="Select language"
        className="flex items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] bg-[color-mix(in_srgb,var(--foreground)_6%,transparent)] px-3 py-1.5 text-[length:var(--text-small)] font-medium text-foreground transition-all duration-300 ease-[var(--ease-out)] hover:border-[color-mix(in_srgb,var(--accent)_40%,transparent)] hover:bg-[color-mix(in_srgb,var(--foreground)_12%,transparent)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
      >
        <Globe className="size-3.5 text-accent" />
        <span className="flex items-center gap-1.5">
          <span>{currentOption.flag}</span>
          <span className="uppercase tracking-wider font-semibold">{currentOption.code}</span>
        </span>
        <ChevronDown className={`size-3.5 text-muted-foreground transition-transform duration-300 ease-[var(--ease-out)] ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 z-50 w-44 rounded-[var(--radius-card)] border border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] bg-[color-mix(in_srgb,var(--card)_95%,transparent)] p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.5),inset_0_1px_0_color-mix(in_srgb,var(--foreground)_10%,transparent)] backdrop-blur-xl animate-in fade-in-50 zoom-in-95">
          <div className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground border-b border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] mb-1">
            Choose language
          </div>
          <div className="flex flex-col gap-0.5">
            {options.map((option) => {
              const isSelected = option.code === language;
              return (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => {
                    setLanguage(option.code as Language);
                    setIsOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-[var(--radius)] px-2.5 py-2 text-xs transition-colors duration-200 ${
                    isSelected
                      ? "bg-[color-mix(in_srgb,var(--foreground)_12%,transparent)] font-semibold text-foreground"
                      : "text-muted-foreground hover:bg-[color-mix(in_srgb,var(--foreground)_6%,transparent)] hover:text-foreground"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-sm">{option.flag}</span>
                    <span>{option.nativeName}</span>
                  </span>
                  {isSelected && <Check className="size-3.5 text-accent" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
