"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import ChevronDownIcon from "../icons/chevron";
import CheckIcon from "../icons/check";

export type ReferenceVersion = "v1" | "v2";

const VERSION_OPTIONS: { value: ReferenceVersion; label: string }[] = [
  { value: "v2", label: "v2 (Latest)" },
  { value: "v1", label: "v1" },
];

interface VersionSelectorProps {
  onNavigate?: () => void;
}

export function getVersionFromPathname(pathname: string): ReferenceVersion {
  if (pathname.startsWith("/reference/v1")) return "v1";
  return "v2";
}

const VersionSelector = ({ onNavigate }: VersionSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentVersion = getVersionFromPathname(pathname);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleVersionClick = (version: ReferenceVersion) => {
    setIsOpen(false);
    if (version === currentVersion) return;

    // Replace the version segment in the current path
    const newPath = pathname.replace(
      `/reference/${currentVersion}`,
      `/reference/${version}`,
    );
    onNavigate?.();
    router.push(newPath);
  };

  const currentOption = VERSION_OPTIONS.find(
    (opt) => opt.value === currentVersion,
  )!;

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <div
        className="flex justify-between items-center p-2 mt-3 mb-3 w-full h-12 rounded-lg border cursor-pointer bg-[#BEC2FF33] dark:bg-[#7076D533] border-[#7076D5] dark:border-[#BEC2FF] [box-shadow:0px_17px_12px_-10px_rgba(112,118,213,0.3)]"
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            setIsOpen(!isOpen);
          }
        }}
        tabIndex={0}
        role="button"
        aria-label="Select API version"
        aria-expanded={isOpen}
      >
        <div className="flex gap-2 items-center">
          <div className="flex justify-center items-center w-8 h-8 shrink-0 rounded-md bg-[#BEC2FF] dark:bg-[#7076D5]">
            <span className="text-xs font-bold text-[#0C1112] dark:text-white">
              API
            </span>
          </div>
          <span className="text-sm font-medium text-foreground">
            {currentOption.label}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <ChevronDownIcon className="mr-1 w-4 h-4" />
        </div>
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-[#F7F7FA] shadow-2xl dark:bg-[#0C1112] border border-border rounded-lg p-1 z-30">
          {VERSION_OPTIONS.map(({ value, label }) => (
            <div
              key={value}
              className={`flex gap-2 justify-between items-center p-2 rounded-lg cursor-pointer group pr-3 ${
                currentVersion === value
                  ? "bg-[#BEC2FF33] dark:bg-[#7076D533]"
                  : "hover:bg-[#0C1112]/5 dark:hover:bg-white/5"
              }`}
              onClick={() => handleVersionClick(value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  handleVersionClick(value);
                }
              }}
              tabIndex={0}
              role="option"
              aria-selected={currentVersion === value}
            >
              <span className="text-sm font-medium">{label}</span>
              {currentVersion === value && (
                <CheckIcon className="text-[#5C64DA] dark:text-[#7076D5]" />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default VersionSelector;
