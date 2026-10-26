import Link from "next/link";
import { footerLinks, site, socials } from "@/data/site";
import { LogoOnDark } from "./Logo";

const socialIcons: Record<string, string> = {
  Facebook: "/figma/social-facebook.svg",
  X: "/figma/social-x.svg",
  Instagram: "/figma/social-instagram.svg",
  YouTube: "/figma/social-youtube.svg",
  LinkedIn: "/figma/social-linkedin.svg",
  TikTok: "/figma/social-tiktok.svg",
};

export function Footer() {
  return (
    <footer
      className="text-white"
      style={{
        background:
          "linear-gradient(90deg, rgb(13,36,61) 0%, rgb(65,94,121) 50%, rgb(13,36,61) 100%)",
      }}
    >
      <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-16 md:grid-cols-3 md:items-start lg:px-16">
        <div className="flex justify-center md:justify-start">
          <LogoOnDark className="h-[120px] w-auto max-w-[200px]" />
        </div>
        <div className="text-center md:text-left">
          <h3 className="text-xl font-semibold">Contact Us</h3>
          <p className="mt-5 flex items-center justify-center gap-2 text-white/90 md:justify-start">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/figma/icon-pin.svg" alt="" width={24} height={24} className="h-5 w-5" />
            {site.location}
          </p>
          <p className="mt-5">
            <a href={`mailto:${site.email}`} className="hover:text-gold">
              {site.email}
            </a>
          </p>
          <p className="mt-5 flex items-center justify-center gap-2 md:justify-start">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/figma/icon-phone.svg" alt="" width={24} height={24} className="h-5 w-5" />
            <a href={`tel:${site.phone}`}>{site.phone}</a>
          </p>
        </div>
        <div className="text-center md:text-left">
          <h3 className="text-xl font-semibold">Follow Us!</h3>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={socialIcons[s.label]} alt="" width={18} height={18} className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="px-6 pb-10 text-center">
        <p className="text-sm font-medium">
          © Copyright 2026 Misk Hair Clinics. All Rights Reserved
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/85">
          {footerLinks.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-gold">
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
