"use client";

import Link from "next/link";
import { CookingPot } from "lucide-react";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/scan", label: "Scan Ingredients" },
  { href: "/search", label: "Search Recipes" },
  { href: "/explore", label: "Explore Foods" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-[#e7d7bc] bg-[rgba(252,247,238,0.95)] backdrop-blur-xl">
      <div className="grid min-h-[76px] grid-cols-[auto_1fr_auto] items-center gap-6 px-5 sm:px-7 lg:px-9">
        <Link href="/" className="flex items-center gap-3 text-[#4b2714]">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f1dec0] text-[#7a4318] shadow-[inset_0_0_0_1px_rgba(130,84,40,0.12)]">
            <CookingPot className="h-5 w-5" />
          </span>
          <span className="font-display text-[22px] leading-none tracking-[-0.02em] sm:text-[26px]">Global Cookbook</span>
        </Link>

        <nav className="hidden items-center justify-center gap-7 md:flex">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "border-b-2 pb-1 text-[13px] font-medium text-[#483a2c] transition-colors",
                  isActive
                    ? "border-[#7e2222] text-[#4b2714]"
                    : "border-transparent hover:border-[#d0b17e] hover:text-[#4b2714]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="justify-self-end">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
