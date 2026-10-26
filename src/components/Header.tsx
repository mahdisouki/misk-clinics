"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems } from "@/data/site";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0d243d] text-white">
      <div className="mx-auto flex h-[88px] max-w-[1440px] items-center justify-between gap-4 px-[30px]">
        <Logo />

        <nav className="hidden items-center text-[14px] font-medium lg:flex">
          {navItems.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setFaqOpen(true)}
                onMouseLeave={() => setFaqOpen(false)}
              >
                <Link
                  href={item.href}
                  className={`whitespace-nowrap px-[6px] py-2 ${
                    pathname.startsWith("/faq") ? "font-bold text-gold" : "hover:text-gold"
                  }`}
                >
                  {item.label}
                </Link>
                {faqOpen && (
                  <div className="absolute left-1/2 top-full z-20 min-w-[180px] -translate-x-1/2 pt-3">
                    <div className="rounded-xl bg-white py-2 text-navy shadow-xl">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2 text-sm hover:bg-soft"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap px-[6px] py-2 ${
                  isActive(item.href) ? "font-bold text-gold" : "hover:text-gold"
                }`}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center">
          <Link
            href="/contact"
            className="hidden min-w-[160px] items-center justify-center rounded-[20px] border-[1.6px] border-white px-[18px] py-[6px] text-[18px] sm:inline-flex"
          >
            Contact
          </Link>
          <button
            type="button"
            className="ml-5 hidden items-center gap-1 sm:inline-flex"
            aria-label="Language"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/figma/flag-uk.svg" alt="" width={35} height={24} className="h-[24px] w-[35px]" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/figma/chevron-down.svg" alt="" width={24} height={24} className="h-6 w-6" />
          </button>
          <button
            type="button"
            className="ml-2 inline-flex h-10 w-10 items-center justify-center rounded-md lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            <span className="flex flex-col gap-1.5">
              <span className="block h-0.5 w-5 bg-white" />
              <span className="block h-0.5 w-5 bg-white" />
              <span className="block h-0.5 w-5 bg-white" />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-navy-mid px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2 text-sm">
            {navItems.map((item) => (
              <div key={item.label}>
                <Link href={item.href} className="block py-2" onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
                {item.children?.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    className="block py-1 pl-4 text-white/80"
                    onClick={() => setOpen(false)}
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            ))}
            <Link
              href="/contact"
              className="mt-2 rounded-full border border-white px-4 py-2 text-center"
              onClick={() => setOpen(false)}
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
