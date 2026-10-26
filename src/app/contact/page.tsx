import { ConsultationForm } from "@/components/ConsultationForm";
import { PageHero } from "@/components/PageHero";
import { site } from "@/data/site";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact" crumbs={[{ label: "Homepage", href: "/" }, { label: "Contact" }]} />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-5">
          <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#cfd8e3] to-[#9aafc2]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/map.jpg" alt="Map" className="h-72 w-full object-cover" />
            <div className="absolute bottom-4 left-4 rounded-md bg-navy/80 px-3 py-2 text-sm text-white">
              Misk Clinics
              <p className="text-xs text-white/80">Sousse, Tunisia</p>
            </div>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="absolute right-4 bottom-4 rounded-full bg-white px-4 py-2 text-sm font-medium text-navy"
            >
              Open in Maps
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Info icon="/figma/icon-pin.svg" label="ADDRESS" value={site.location} />
            <Info icon="/figma/icon-email.svg" label="EMAIL" value={site.email} invert />
            <Info icon="/figma/wa-fab-icon.svg" label="WHATSAPP" value={site.whatsapp} />
            <Info icon="/figma/icon-phone.svg" label="PHONE" value={site.phone} />
          </div>
        </div>
        <ConsultationForm />
      </section>
    </>
  );
}

function Info({
  icon,
  label,
  value,
  invert = false,
}: {
  icon: string;
  label: string;
  value: string;
  invert?: boolean;
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-line bg-white px-5 py-5 shadow-sm">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={icon}
          alt=""
          width={24}
          height={24}
          className={`h-6 w-6 object-contain ${invert ? "brightness-0 invert" : ""}`}
        />
      </span>
      <div>
        <p className="text-xs font-semibold tracking-wide">{label}</p>
        <p className="text-sm text-muted">{value}</p>
      </div>
    </div>
  );
}
