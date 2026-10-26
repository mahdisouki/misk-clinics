"use client";

import { useState } from "react";
import Link from "next/link";

type Variant = "hero" | "navy" | "navy-orange";

export function ConsultationForm({
  variant = "navy-orange",
  title = "GET FREE CONSULTATION",
}: {
  variant?: Variant;
  title?: string;
}) {
  const [sent, setSent] = useState(false);
  const isHero = variant === "hero";
  const orange = variant === "navy-orange";

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <form
      onSubmit={onSubmit}
      className={`w-full p-6 shadow-[0_20px_50px_rgba(4,29,51,0.18)] sm:p-8 ${
        isHero
          ? "rounded-[32px] bg-white text-navy"
          : "rounded-[32px] bg-navy text-white"
      }`}
    >
      <h3 className={`text-center text-lg font-bold tracking-wide ${isHero ? "text-navy" : ""}`}>
        {title}
      </h3>
      {sent ? (
        <p className="mt-6 text-center text-sm">
          Thank you. Our team will contact you shortly.
        </p>
      ) : (
        <div className="mt-6 space-y-5">
          <Field isHero={isHero} icon="user" placeholder="Full Name" name="name" />
          <Field isHero={isHero} icon="mail" placeholder="E-mail" name="email" type="email" />
          <div className="flex items-end gap-3">
            <div
              className={`flex w-[72px] items-center gap-1 border-b pb-2 text-sm ${
                isHero ? "border-navy/30" : "border-white/40"
              }`}
            >
              +216
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/figma/form-caret.svg"
                alt=""
                width={10}
                height={6}
                className={`h-[6px] w-[10px] ${isHero ? "" : "brightness-0 invert"}`}
              />
            </div>
            <Field isHero={isHero} icon="phone" placeholder="Phone" name="phone" className="flex-1" />
          </div>
          {variant !== "hero" && orange && (
            <textarea
              name="message"
              rows={2}
              placeholder="Your message.."
              className="w-full resize-none border-b border-white/40 bg-transparent py-2 text-sm outline-none placeholder:text-white/60"
            />
          )}
          <label className="flex items-start gap-2 text-xs">
            <input type="checkbox" required className="mt-0.5" />
            <span>
              I have read and accept the{" "}
              <Link href="/privacy" className="text-orange underline">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          <button
            type="submit"
            className={`flex w-full items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold ${
              isHero
                ? "bg-navy text-white hover:bg-navy-mid"
                : orange
                  ? "bg-orange text-white hover:bg-orange-hover"
                  : "bg-navy-deep text-white"
            }`}
          >
            Submit
            <span aria-hidden className="text-lg leading-none">
              ›
            </span>
          </button>
        </div>
      )}
    </form>
  );
}

function Field({
  isHero,
  icon,
  placeholder,
  name,
  type = "text",
  className = "",
}: {
  isHero: boolean;
  icon: "user" | "mail" | "phone";
  placeholder: string;
  name: string;
  type?: string;
  className?: string;
}) {
  const src =
    icon === "user"
      ? "/figma/icon-user.svg"
      : icon === "mail"
        ? "/figma/icon-email.svg"
        : "/figma/icon-phone.svg";

  return (
    <label
      className={`flex items-center gap-3 border-b pb-2 ${
        isHero ? "border-navy/25" : "border-white/40"
      } ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        width={24}
        height={24}
        className={`h-5 w-5 object-contain ${
          isHero
            ? icon === "phone"
              ? "brightness-0"
              : ""
            : icon === "phone"
              ? ""
              : "brightness-0 invert"
        }`}
      />
      <input
        required
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm outline-none placeholder:opacity-70"
      />
    </label>
  );
}
