import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#e4d0b3] bg-[rgba(250,243,232,0.9)]">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-4 px-4 py-8 text-sm text-[#5d503e] sm:px-6 lg:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-2xl text-[#4f2712]">Global Cookbook</p>
          <p className="mt-2">Traditional recipes, ingredient scanning, and regional food discovery.</p>
        </div>
        <div className="flex gap-4">
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
