"use client";

import { useState } from "react";
import { site } from "@/data/site";

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const href = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`;

  return (
    <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[340px] overflow-hidden rounded-[16px] bg-white shadow-[0_12px_40px_rgba(0,0,0,0.28)]">
          <div className="flex items-center gap-3 bg-[#0b5c4b] px-4 py-3 text-white">
            <div className="relative shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/figma/wa-avatar.png"
                alt=""
                width={44}
                height={44}
                className="h-11 w-11 rounded-full bg-white object-cover"
              />
              <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-[#0b5c4b] bg-[#25D366]" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">Misk Hair Clinics</p>
              <p className="text-xs text-white/85">Typically replies instantly</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="text-lg leading-none text-white/80 hover:text-white"
            >
              ×
            </button>
          </div>
          <div
            className="relative space-y-2 px-4 pt-3 pb-5"
            style={{
              backgroundImage: "url(/figma/wa-bg.jpg)",
              backgroundSize: "cover",
            }}
          >
            <p className="text-right text-[11px] text-[#667781]">2:30</p>
            <div className="relative max-w-[88%] rounded-[18px] bg-white px-4 py-3 text-[14px] leading-5 text-[#111b21] shadow-sm">
              <span className="absolute top-0 -left-[7px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/figma/wa-svg-1.svg" alt="" width={9} height={17} className="h-[17px] w-[9px]" />
              </span>
              Hi there 👋
              <br />
              Would you like to have a free online hair analysis today to start your
              transformation?
            </div>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-[11px] text-sm font-semibold text-white"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/figma/wa-start.svg" alt="" width={24} height={24} className="h-6 w-6" />
              Start Chat
            </a>
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-[0_8px_24px_rgba(0,0,0,0.18)]"
        aria-label="Open WhatsApp chat"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/figma/wa-fab.png" alt="WhatsApp" width={40} height={40} className="h-10 w-10 object-contain" />
      </button>
    </div>
  );
}
