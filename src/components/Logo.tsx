import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex shrink-0 items-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/figma/logo.png"
        alt="Misk Clinics"
        width={114}
        height={105}
        className={compact ? "h-12 w-auto object-contain" : "h-[72px] w-auto object-contain"}
      />
    </Link>
  );
}

export function LogoOnDark({ className = "h-[147px] w-[160px]" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/figma/logo.png"
      alt="Misk Clinics"
      width={160}
      height={147}
      className={`object-contain object-left ${className}`}
    />
  );
}
