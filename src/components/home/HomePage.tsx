import Link from "next/link";
import { ConsultationForm } from "@/components/ConsultationForm";
import { EnquireButton } from "@/components/ContentWithSidebar";
import {
  CostTabs,
  DoctorCarousel,
  FaqGrid,
  GuideTabs,
  PhilosophyList,
} from "@/components/home/Interactive";

const treatments = [
  { label: "Hair Transplant", src: "/figma/treat-hair.png" },
  { label: "Beard Transplant", src: "/figma/treat-beard.png" },
  { label: "Eyebrow Transplant", src: "/figma/treat-eyebrow.png" },
  { label: "Female Hair Transplant", src: "/figma/treat-female.png" },
  { label: "Afro Hair Transplant", src: "/figma/treat-afro.png" },
  { label: "Restoration of Sideburns", src: "/figma/treat-sideburn.png" },
  { label: "Moustache Transplant", src: "/figma/treat-moustache.png" },
  { label: "Mesotherapy", src: "/figma/treat-meso.png" },
  { label: "Hair Transplantation And Local Anesthesia", src: "/figma/treat-ozon.png" },
];

const techCards = [
  { src: "/images/tech-sapphire.jpg", label: "Sapphire Hair Transplant" },
  { src: "/images/tech-dhi.jpg", label: "DHI Hair Transplant" },
  { src: "/images/tech-manuel.jpg", label: "Manuel FUE Hair Transplant" },
  { src: "/images/procedure-marking.jpg", label: "Body Hair Transplant" },
  { src: "/images/clinic-treatment.jpg", label: "Unshaven Hair Transplant" },
  { src: "/images/clinic-meeting.jpg", label: "Long FUE Hair Transplant" },
];

export function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <section className="px-4 py-16">
        <Eyebrow>Our Experienced Doctor Staff</Eyebrow>
        <H2>Meet The Doctors</H2>
        <div className="mx-auto mt-10 max-w-6xl">
          <DoctorCarousel />
        </div>
      </section>
      <BeforeAfter />
      <Philosophy />
      <WhyChoose />
      <Treatments />
      <Clinic />
      <PatientGuide />
      <TechniquesDark />
      <About />
      <Cost />
      <TunisiaCapital />
      <Benefits />
      <BestClinic />
      <Types />
      <Journey />
      <WhyPatients />
      <Faq />
    </>
  );
}

function Hero() {
  return (
    <section
      className="relative overflow-hidden text-white"
      style={{
        background:
          "linear-gradient(180deg, #0d243d 0%, #1a4a6a 45%, #58809f 100%)",
      }}
    >
      <div className="mx-auto grid max-w-[1440px] items-end gap-8 px-4 pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
        <div className="relative min-h-[420px]">
          <div className="absolute top-0 left-1/2 z-10 w-full -translate-x-1/2 text-center lg:left-0 lg:translate-x-0 lg:text-left">
            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl lg:text-[52px] lg:leading-[1.15]">
              Hair Transplant in TUNISIA
            </h1>
            <p className="mt-3 text-lg text-white/85">
              Hair Transplant by Award-Winning Doctors
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/figma/hero-doctors.png"
            alt="Misk Hair Clinics surgeons"
            className="relative z-0 mx-auto mt-24 max-h-[520px] w-auto object-contain lg:ml-0"
          />
        </div>
        <div className="relative z-10 mb-8 max-w-md justify-self-center lg:mb-16 lg:justify-self-end">
          <ConsultationForm variant="hero" />
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              ["/figma/badge-google.png", "Google reviews"],
              ["/figma/badge-trustpilot.png", "Trustpilot reviews"],
              ["/figma/badge-proven.png", "ProvenExpert reviews"],
              ["/figma/badge-realself.png", "RealSelf reviews"],
            ].map(([src, alt]) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={alt} src={src} alt={alt} className="h-auto w-full object-contain" />
            ))}
          </div>
        </div>
      </div>
      <div className="bg-[#7ea3b8] px-4 py-4 text-center text-sm sm:text-base">
        Since 2018, our surgeons have performed 30,000+ hair transplants in Tunisia for
        patients from the UK, France and across Europe.{" "}
        <Link href="/before-after" className="font-semibold underline">
          See our results
        </Link>
      </div>
    </section>
  );
}

function Stats() {
  const items = [
    ["20+", "Years of", "Experience"],
    ["5+", "Hair Transplant", "Doctor"],
    ["1000+", "Happy", "Patient"],
  ];
  return (
    <section className="mx-auto grid max-w-5xl grid-cols-3 px-4 py-16">
      {items.map(([n, a, b], i) => (
        <div key={n} className={`text-center ${i < 2 ? "border-r border-line" : ""}`}>
          <p className="text-4xl font-extrabold text-navy md:text-6xl">{n}</p>
          <p className="mt-2 text-sky-dark md:text-lg">{a}</p>
          <p className="text-muted">{b}</p>
        </div>
      ))}
    </section>
  );
}

function BeforeAfter() {
  return (
    <section className="px-4 pb-16">
      <Eyebrow>New Hair New You</Eyebrow>
      <H2>Hair Transplant Tunisia Before & After Results</H2>
      <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-2">
        {["/images/ba-4000.jpg", "/images/ba-4500.jpg"].map((src) => (
          <div key={src} className="overflow-hidden rounded-3xl bg-navy">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="Before and after hair transplant" className="h-[420px] w-full object-cover object-bottom" />
          </div>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Link
          href="/before-after"
          className="inline-flex rounded-full bg-orange px-8 py-3 font-semibold text-white hover:bg-orange-hover"
        >
          Before & After
        </Link>
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-10 lg:grid-cols-2">
      <div>
        <Eyebrow align="left">Philosophy</Eyebrow>
        <h2 className="mt-2 text-3xl font-bold md:text-4xl">Misk True™ Philosophy</h2>
        <p className="mt-4 max-w-xl text-muted leading-7">
          Misk Hair Clinic has disciplined the way of performing hair transplantation around
          the TRUE Philosophy, which consists of four elements, and these four elements
          revolve around the four main values of the brand.
        </p>
        <div className="mt-6 max-w-xl">
          <PhilosophyList />
        </div>
      </div>
      <div className="flex justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/philosophy-hair.jpg"
          alt="Hair follicles illustration"
          className="max-h-[380px] w-auto object-contain"
        />
      </div>
    </section>
  );
}

function WhyChoose() {
  return (
    <section className="px-4 py-16">
      <H2>Why Choose Misk Hair Clinic?</H2>
      <p className="mx-auto mt-6 max-w-4xl text-center text-muted leading-7">
        Hair is an important part of our aesthetic perception and self-confidence. Correct
        applications strengthen not only the appearance but also the person&apos;s
        self-confidence. Misk Hair Clinic offers best-in-class medical procedures with
        advanced medical techniques and ethical approach. With the experience of our
        specialist doctors, our patient-oriented service approach and our culture of
        hospitality, we ensure that you achieve natural and successful hair transplant
        results.
      </p>
    </section>
  );
}

function Treatments() {
  return (
    <section className="px-4 pb-16">
      <Eyebrow>Real Transformation</Eyebrow>
      <H2>Our Treatments</H2>
      <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-5 sm:grid-cols-3">
        {treatments.map((t) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={t.label}
            src={t.src}
            alt={t.label}
            className="aspect-square w-full rounded-[32px] object-cover shadow-sm"
          />
        ))}
      </div>
    </section>
  );
}

function Clinic() {
  return (
    <section className="px-4 py-10">
      <Eyebrow>Gallery</Eyebrow>
      <H2>Our Clinic</H2>
      <div className="mx-auto mt-10 grid max-w-6xl grid-cols-2 gap-4 md:grid-cols-3">
        <div className="col-span-2 row-span-2 overflow-hidden rounded-3xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/clinic-reception.jpg" alt="Clinic reception" className="h-full min-h-[280px] w-full object-cover" />
        </div>
        <div className="overflow-hidden rounded-3xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/clinic-waiting.jpg" alt="Waiting area" className="h-48 w-full object-cover md:h-full" />
        </div>
        <div className="overflow-hidden rounded-3xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/clinic-meeting.jpg" alt="Consultation room" className="h-48 w-full object-cover md:h-full" />
        </div>
        <div className="overflow-hidden rounded-3xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/clinic-wash.jpg" alt="Wash stations" className="h-48 w-full object-cover" />
        </div>
        <div className="overflow-hidden rounded-3xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/clinic-treatment.jpg" alt="Treatment room" className="h-48 w-full object-cover" />
        </div>
      </div>
    </section>
  );
}

function PatientGuide() {
  return (
    <section className="bg-soft px-4 py-16">
      <Eyebrow>Real Transformation</Eyebrow>
      <H2>Patient Guide</H2>
      <div className="mx-auto mt-6 flex justify-center">
        <svg viewBox="0 0 64 64" className="h-16 w-16 stroke-navy" fill="none" strokeWidth="1.6">
          <circle cx="28" cy="24" r="8" />
          <path d="M16 48c2-8 8-12 12-12s10 4 12 12" />
          <circle cx="44" cy="22" r="10" />
          <path d="M40 18h8M44 14v8" />
        </svg>
      </div>
      <p className="mt-2 text-center font-semibold">Operation Day</p>
      <GuideTabs />
    </section>
  );
}

function TechniquesDark() {
  const tiles = [
    { src: "/images/procedure-marking.jpg", label: "Sapphire Hair Transplant" },
    { src: "/images/clinic-treatment.jpg", label: "DHI Hair Transplantation" },
    { src: "/images/clinic-meeting.jpg", label: "Manuel Fue Hair Transplant" },
    { src: "/images/founders.jpg", label: "Body Hair Transplant" },
    { src: "/images/doctor-omar-mechi.jpg", label: "Unshaven Hair Transplant" },
    { src: "/images/clinic-wash.jpg", label: "Needle-Free Anesthesia" },
  ];
  return (
    <section className="bg-navy px-4 py-16 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        <div className="grid grid-cols-3 gap-3">
          {tiles.map((t) => (
            <div key={t.label} className="relative overflow-hidden rounded-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={t.src} alt="" className="h-36 w-full object-cover" />
              <p className="absolute inset-x-0 bottom-0 bg-black/40 px-2 py-2 text-center text-xs font-medium">
                {t.label}
              </p>
            </div>
          ))}
        </div>
        <div>
          <p className="text-sky">Real Transformation</p>
          <h2 className="mt-2 text-4xl font-bold">Techniques</h2>
          <p className="mt-5 leading-7 text-white/85">
            Misk Hair Clinic applies the highest standards in hair transplantation
            operations. For example, ensuring that the{" "}
            <strong>Sapphire FUE Transplantation</strong> technique is an indispensable
            standard in all operations is a clear reflection of Misk Hair Clinic, which was
            founded by medical doctors. Operations at Misk Hair Clinic are performed by
            medical doctors and a healthcare team.
          </p>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-2">
      <div>
        <Eyebrow align="left">About Misk Hair Clinic</Eyebrow>
        <h2 className="mt-2 text-4xl font-bold">Doctor-Founded Hair Transplants in Tunisia</h2>
        <p className="mt-5 leading-7 text-muted">
          Misk Hair Clinic was founded in 2018 by{" "}
          <Link href="/doctors/mohamed-mhiri" className="text-navy underline">
            Dr. Mohamed Mhiri
          </Link>{" "}
          and Dr Mahdi Mhiri. We are one of the few clinics in Tunisia founded and managed
          by doctors.
        </p>
        <p className="mt-4 leading-7 text-muted">
          For over 8 years we have been performing Sapphire FUE and DHI procedures under
          surgeon supervision. Since our founding we have performed{" "}
          <strong>over 30,000 procedures</strong> and serve{" "}
          <strong>approximately 5,000</strong> international patients annually.
        </p>
      </div>
      <div>
        <div className="flex aspect-video items-center justify-center rounded-3xl bg-[repeating-conic-gradient(#eee_0_25%,#fff_0_50%)] bg-size-[20px_20px] text-muted">
          Watch the BBC documentary about Paul, who chose Misk Hair Clinic for his hair
          transplant.
        </div>
        <p className="mt-2 text-center text-xs text-muted">
          Watch the BBC documentary about Paul, who chose Misk Hair Clinic for his hair
          transplant.
        </p>
      </div>
    </section>
  );
}

function Cost() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <div className="rounded-3xl bg-soft p-6 md:p-10">
        <h2 className="text-3xl font-bold">Average Cost of Hair Transplants in Tunisia</h2>
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          <p className="leading-7 text-muted">
            Around one million people fly to Tunisia every year for hair transplants, a
            figure reported by the Turkish Health Tourism Association, and most of them
            land in Tunisia. The reason is simple arithmetic. A hair transplant in the
            United States averages £6,000 to £12,000 and can pass £15,000, according to
            GoodRx, while a registered nurse from California told NPR his procedure in
            Tunisia came to around £3,400 with flights and lodging included. We perform
            Sapphire FUE and DHI hair transplants in Tunisia under three all-inclusive
            packages, Gold at £2,390, Platinum at £3,290, and Diamond at £5,790, with
            surgery, accommodation, transfers, and aftercare all counted in.
          </p>
          <p className="border-l border-navy/20 pl-6 leading-7 text-muted">
            The hard part is no longer finding a low price. It is separating a doctor-led
            clinic with real accountability from the wholesale operations that have grown up
            around the boom. What follows sets out how Turkish pricing compares with the
            markets most patients fly in from, what the procedure actually gives you, how
            the techniques differ, who makes a good candidate, what recovery looks like
            month by month, and the criteria worth applying to any clinic before you book;
            this one included. Start with the cost comparison below.
          </p>
        </div>
      </div>
      <div className="mt-8">
        <CostTabs />
      </div>
      <p className="mt-4 text-sm leading-6 text-muted">
        US clinics operate under some of the strictest facility and insurance regulations in
        the world, and that regulatory overhead shows up directly in the per-graft rate. The
        surgical technique itself, FUE or DHI, is the same technique used in Tunisia. What
        changes is the cost base behind it and the pricing model, per graft rather than a
        fixed package.
      </p>
      <div className="mt-6 text-center">
        <Link
          href="/price"
          className="inline-flex rounded-full bg-orange px-6 py-3 text-sm font-semibold text-white"
        >
          See the All Hair Transplant Costs ›
        </Link>
      </div>
      <p className="mt-4 text-center text-xs text-muted">
        Figures are typical market ranges for a comparable procedure and vary by graft count,
        technique, and individual clinic quotes.
      </p>
    </section>
  );
}

function TunisiaCapital() {
  const years = [
    { y: "2021", n: "729,592", h: 40 },
    { y: "2022", n: "1,381,807", h: 72 },
    { y: "2023", n: "1,538,643", h: 88 },
    { y: "2024", n: "1,506,442", h: 84 },
    { y: "2025", n: "1,398,580", h: 78 },
  ];
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="rounded-3xl bg-soft p-6 md:p-10">
        <h2 className="text-3xl font-bold">Why Tunisia Became the Capital of Hair Transplants?</h2>
        <p className="mt-5 max-w-4xl leading-7 text-muted">
          Tunisia did not undercut the world by cutting corners. It built scale. Tunisia
          alone runs a dense network of clinics that handle high daily case volumes, which
          lets experienced teams refine extraction and placement across thousands of
          procedures a year. That surgical repetition, paired with a favourable exchange
          rate and lower operating costs, is what produces the price gap rather than a
          quality gap at accredited clinics.
        </p>
        <h3 className="mt-10 font-semibold">International Health Tourism Visitors to Tunisia</h3>
        <p className="text-xs text-muted">Ministry of Health data, 2021 to 2025</p>
        <p className="mt-4 text-xs font-semibold tracking-wide text-muted">PATIENT COUNT</p>
        <div className="mt-4 flex items-end gap-4 md:gap-8">
          {years.map((bar, idx) => (
            <div key={bar.y} className="flex flex-1 flex-col items-center">
              <span className="mb-1 text-xs font-semibold">{bar.n}</span>
              <div
                className="w-full max-w-[90px] rounded-t-md"
                style={{
                  height: bar.h * 1.4,
                  background: ["#cfd6de", "#7eb6d4", "#6a93b0", "#1a3d63", "#0b2a4a"][idx],
                }}
              />
              <span className="mt-2 text-sm">{bar.y}</span>
            </div>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-5 gap-2 text-center text-sm">
          {["£2,016,262", "£2,206,750", "£3,006,092", "£3,022,957", "£3,022,452"].map((v) => (
            <p key={v} className="font-medium">
              {v}
            </p>
          ))}
        </div>
        <p className="mt-4 text-[11px] text-muted">
          Source: USHAS, Tunisia&apos;s International Health Services Inc., operating under the
          Turkish Ministry of Health, data compiled by the Turkish Statistical Institute
          (TurkStat). Hair transplantation is the single largest procedure category within
          this volume.
        </p>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <p className="leading-7 text-muted">
            The numbers describe an industry, not a side business. The Turkish Health
            Tourism Association reported roughly one million hair transplant visitors in a
            single recent year, spending close to £2 billion. Health tourism across all
            treatments brought close to 1.4 million visitors and just over £3 billion in
            revenue in 2025.
          </p>
          <p className="leading-7 text-muted">
            Scale cuts both ways, and the responsible thing is to say so. Our co-founder Dr.
            Mohamed Mhiri described the current market to NPR in 2025 as having a
            &quot;Wild West&quot; quality, where the burden falls on the patient to do their
            homework. That is exactly why accreditation and surgeon involvement matter more
            in Tunisia than the headline price.
          </p>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h2 className="text-3xl font-bold md:text-4xl">
        What Are the Benefits of Getting a Hair Transplant in Tunisia?
      </h2>
      <p className="mt-4 max-w-4xl leading-7 text-muted">
        The market conditions above explain why Tunisia leads on volume. What follows is
        what those conditions actually change for you as a patient, from the price you pay
        to the number of cases the team operating on you has already handled.
      </p>
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <h3 className="text-xl font-semibold">Lower Cost Without a Drop in Technique</h3>
          <p className="leading-7 text-muted">
            The same Sapphire FUE and DHI methods used in London or New York, at a fraction
            of the price. The gap comes from exchange rates and operating costs, not from a
            cheaper version of the surgery.
          </p>
          <h3 className="text-xl font-semibold">One Fixed Price, Nothing Bolted On</h3>
          <p className="leading-7 text-muted">
            Surgery, hotel, VIP transfers, medication, and follow-up are quoted as a single
            figure before you fly, rather than a per-graft rate that only becomes final once
            the session is over.
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/procedure-marking.jpg"
          alt="Hairline marking before surgery"
          className="h-64 w-full rounded-3xl object-cover"
        />
      </div>
      <div className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-2">
        <div>
          <p className="text-5xl font-extrabold">3–5</p>
          <p className="text-sky">days in Tunisia</p>
          <h3 className="mt-3 font-semibold">A Short Trip, Not a Long Course</h3>
          <p className="mt-2 text-sm leading-6 text-muted">
            Three to five days in Tunisia covers the consultation, the surgery, the first
            wash, and a recovery day. Most patients take a single block of leave rather than
            repeated clinic visits over months.
          </p>
        </div>
        <div>
          <p className="text-5xl font-extrabold">12</p>
          <p className="text-sky">months of aftercare</p>
          <h3 className="mt-3 font-semibold">Aftercare That Follows You Home</h3>
          <p className="mt-2 text-sm leading-6 text-muted">
            The trip ends after a few days but the result takes a year to settle, which is
            why a structured 12-month plan with remote photo check-ins matters more than
            anything that happens on the surgery day itself.
          </p>
        </div>
      </div>
      <div className="mt-8 grid gap-6 border-t border-line pt-8 md:grid-cols-2">
        <h3 className="font-semibold">Surgical Volume and Experience</h3>
        <p className="text-sm leading-6 text-muted">
          Benefiting from continuous daily practice, specialized teams in Tunisia refine
          their extraction and placement techniques while maintaining a highly individualized
          approach for every patient. In a technique-dependent operation, combining that
          extensive repetition with personalized care is worth more than any single piece of
          equipment.
        </p>
        <h3 className="font-semibold">Every Technique Under One Roof</h3>
        <p className="text-sm leading-6 text-muted">
          FUE, Sapphire FUE, and DHI are all routinely available here, so the method is
          matched to your donor capacity and hair type rather than to whatever a single
          clinic happens to offer.
        </p>
        <h3 className="font-semibold">Accreditation You Can Verify</h3>
        <p className="text-sm leading-6 text-muted">
          International standards such as TEMOS apply here as they do anywhere else, so a
          clinic&apos;s accreditation can be checked independently before you commit rather
          than taken on faith from an advert.
        </p>
        <h3 className="font-semibold">Care in Your Own Language</h3>
        <p className="text-sm leading-6 text-muted">
          Dedicated interpreters in English, French, German, Italian, Spanish, Arabic, and
          other major languages mean consent, aftercare instructions, and follow-up
          conversations happen in a language you actually think in.
        </p>
      </div>
    </section>
  );
}

function BestClinic() {
  return (
    <section className="bg-navy px-4 py-16 text-white">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold md:text-4xl">
          What Does the &quot;Best Hair Transplant Clinic in Tunisia&quot; Actually Mean?
        </h2>
        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <p className="leading-7 text-white/85">
            There is no official ranking of hair transplant clinics in Tunisia. No medical
            authority certifies a single &quot;best&quot; clinic. Any list or ad claiming a
            number one spot is marketing, not medicine. The best clinic is the one whose
            standards match your individual case, and that can be measured against objective
            criteria: international accreditation such as TEMOS, the degree of surgeon
            involvement in critical stages like hairline design and incision rather than
            technician-run and volume-focused workflows, transparent all-inclusive pricing
            with no hidden fees, verified long-term patient results, a structured aftercare
            programme, and honest graft planning based on your donor capacity, including the
            willingness to say no when you are not a suitable candidate.
          </p>
          <p className="border-l-2 border-sky pl-6 leading-7 text-white/85">
            Personal factors matter too. Language support, the technique that fits your hair
            type, and how thoroughly your case is analysed before any commitment all shape
            the outcome. Rather than searching for the best clinic, evaluate every clinic,
            including ours, against these criteria. A clinic confident in its standards will
            welcome the scrutiny.
          </p>
        </div>
      </div>
    </section>
  );
}

function Types() {
  return (
    <section className="bg-[#f3f6f8] px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <Eyebrow align="left">Hair Transplant Technique and Treatments</Eyebrow>
        <h2 className="mt-2 text-3xl font-bold">
          Different Types of Hair Transplants Performed in Tunisia
        </h2>
        <p className="mt-4 max-w-4xl text-muted leading-7">
          Explore our default technique, the specialist considerations that can change how it
          is performed, and how treatment is planned around your case, whether that is a
          full hairline rebuild or a beard.
        </p>
        <div className="mt-12">
          <div className="mb-4 h-1 w-10 bg-sky" />
          <h3 className="text-2xl font-bold">Techniques</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {techCards.map((c) => (
              <div key={c.label} className="relative overflow-hidden rounded-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.src} alt={c.label} className="h-44 w-full object-cover" />
                <p className="absolute inset-x-0 bottom-0 bg-navy/70 px-3 py-3 text-sm font-medium text-white">
                  {c.label}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-3xl font-bold">
              Denser Packing and Finer Incisions With Sapphire FUE
            </h3>
            <p className="mt-4 leading-7 text-muted">
              <Link href="/hair-transplant" className="underline">
                Sapphire FUE
              </Link>{" "}
              follows the same extraction process as standard FUE, but recipient sites are
              opened with blades made from sapphire crystal rather than steel. The finer,
              V-shaped incision this creates can support denser graft packing and a more
              precise hairline, which is why it is our default technique for most patients.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-navy">
              {[
                "Sapphire blades create narrower, V-shaped incisions",
                "Supports denser graft packing in the recipient area",
                "Comfortable for larger sessions above 3,000 grafts",
                "Default technique for full hairline rebuilds and crown coverage",
                "Sapphire incision: recipient sites are opened with sapphire blades at the planned angle and density",
              ].map((t) => (
                <li key={t} className="flex gap-2">
                  <span className="text-sky">✓</span> {t}
                </li>
              ))}
            </ul>
            <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <Spec label="Technique" value="Individual grafts extracted with a micro-punch, recipient sites opened with sapphire blades" />
              <Spec label="Duration" value="6 to 8 hours" />
              <Spec label="Suitability" value="Broad coverage, full hairline rebuilds, crown density, larger sessions" />
              <Spec label="Anaesthesia" value="Local" />
              <Spec label="Recovery" value="5 to 7 days" />
              <Spec label="Results" value="Initial growth from month 3 to 4, full result at 12 to 18 months" />
              <Spec label="Scars" value="Dot-like, under 1mm, in both donor and recipient areas" />
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <EnquireButton />
              <Link href="/hair-transplant" className="font-semibold underline">
                Sapphire FUE ›
              </Link>
            </div>
          </div>
          <div className="flex aspect-video items-center justify-center rounded-3xl bg-white text-sm text-muted shadow-sm">
            The Sapphire FUE technique explained by our co-founder and hair transplant
            surgeon, Dr Mahdi Mhiri.
          </div>
        </div>
        <div className="mt-16">
          <div className="mb-4 h-1 w-10 bg-sky" />
          <h3 className="text-2xl font-bold">Treatments</h3>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <div>
              <p className="mb-3 text-center font-semibold">Scalp Pattern Loss</p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  ["Hair Transplant for Men", "/images/treat-men.jpg"],
                  ["Hair Transplant for Women", "/images/treat-women.jpg"],
                  ["Afro Hair Transplant", "/images/treat-afro.jpg"],
                ].map(([l, s]) => (
                  <div key={l} className="relative overflow-hidden rounded-2xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s} alt={l} className="h-28 w-full object-cover" />
                    <p className="absolute inset-x-0 bottom-0 bg-navy/70 px-2 py-2 text-[11px] text-white">
                      {l}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-3 text-center font-semibold">Facial Hair</p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  ["Beard Transplant", "/images/treat-beard.jpg"],
                  ["Eyebrow Transplant", "/images/treat-eyebrow.jpg"],
                  ["Sideburn Transplant", "/images/treat-sideburn.jpg"],
                ].map(([l, s]) => (
                  <div key={l} className="relative overflow-hidden rounded-2xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s} alt={l} className="h-28 w-full object-cover" />
                    <p className="absolute inset-x-0 bottom-0 bg-navy/70 px-2 py-2 text-[11px] text-white">
                      {l}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 max-w-3xl">
          <h3 className="text-2xl font-bold">
            Treat Norwood-Stage Pattern Loss With a Men&apos;s Hair Transplant
          </h3>
          <p className="mt-4 leading-7 text-muted">
            Most male hair loss follows the Norwood scale, a receding hairline and thinning
            crown driven by androgenetic alopecia. Treatment is planned around your current
            Norwood stage and how much donor hair remains, since a plan that ignores future
            loss can look uneven a few years later.
          </p>
          <ul className="mt-5 space-y-2 text-sm">
            {[
              "Planned around your specific Norwood stage",
              "Hairline, crown, or both treated in a single session",
              "Long-term loss pattern considered, not only today's gap",
              "Suitable from Norwood stage 2 through 7",
              "Technique flexibility: FUE, Sapphire FUE, or DHI depending on your case",
              "Combinable: Can be paired with beard or eyebrow work on the same trip",
            ].map((t) => (
              <li key={t} className="flex gap-2">
                <span className="text-sky">✓</span> {t}
              </li>
            ))}
          </ul>
        </div>
        <h3 className="mt-16 text-3xl font-bold">Who is a Good Candidate for Hair Transplant Surgery?</h3>
        <p className="mt-4 max-w-2xl text-muted">
          The strongest candidate is an adult with stable pattern hair loss, a healthy donor
          area, and expectations grounded in what surgery can actually deliver.
        </p>
        <ul className="mt-6 max-w-xl space-y-3 text-sm font-medium">
          {[
            "Stable pattern hair loss",
            "A healthy donor area",
            "Expectations grounded in what surgery can actually deliver",
            "Well-controlled blood pressure, normal haemoglobin, and no clotting disorder",
          ].map((t) => (
            <li key={t} className="flex gap-2 border-b border-line py-2">
              <span className="text-sky">✓</span> {t}
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-4xl text-sm leading-7 text-muted">
          Male pattern baldness, or androgenetic alopecia, and female pattern hair loss both
          respond best, because the donor follicles keep their resistance to future shedding
          once relocated. Diffuse thinning driven by stress, medication, or an autoimmune
          condition usually needs medical treatment first. Age plays a quieter role than
          most people expect. Loss patterns tend to settle after 25. Well-controlled blood
          pressure, normal haemoglobin, and no clotting disorder lower the risk during
          surgery, and stopping smoking for two weeks on either side of the procedure
          measurably improves how well grafts survive.
        </p>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-3xl font-bold">What the Journey Actually Looks Like</h2>
      <p className="mt-3 max-w-3xl text-muted">
        From the first online message to the moment new hair starts to fill in, the process
        unfolds in five clear stages. See what happens at each stage and how long it takes.
      </p>
      <div className="mt-8 flex justify-between text-sm font-semibold">
        {[
          ["1", "Before You Fly"],
          ["2", "Day 1 in Tunisia"],
          ["3", "Day 2 · 6 to 8 Hours"],
          ["4", "Day 3 · Before Flying Home"],
          ["5", "12 Months of Follow-Up"],
        ].map(([n, l]) => (
          <div key={n} className="max-w-[18%] text-center">
            <p className="text-lg">{n}</p>
            <p>{l}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <Step
          n="1"
          title="Before You Fly"
          heading="Online Consultation"
          body="You get in touch through the website, WhatsApp, or a call, and tell us what is happening with your hair and what you want from it. There is no commitment and no payment at this stage."
        />
        <Step
          title="Share Photos of Your Scalp"
          body="You send clear photos of the front, sides, crown, and back of your head in good natural light. These images are what our medical team judge your donor density and the stage of your loss against."
        />
        <Step
          title="Get Your Plan and Price"
          body="Our team reviews your photos and comes back with an estimated graft count, the technique suited to your hair type and donor capacity, and the package price in writing."
        />
      </div>
      <div className="mt-4">
        <EnquireButton />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/journey-strip.jpg"
        alt="Online consultation, scalp photos, and written plan"
        className="mt-8 h-48 w-full rounded-2xl object-cover"
      />
      <p className="mt-2 text-center text-xs text-muted">
        Online consultation, the scalp photos you send, and the written plan and price that
        comes back — the three steps before you fly.
      </p>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div>
          <p className="font-semibold text-sky">2 Day 1 in Tunisia</p>
          <h3 className="mt-1 font-semibold">Arrival & Hairline Design</h3>
          <p className="mt-2 text-sm leading-7 text-muted">
            You meet the medical team in person, have a face-to-face examination and a blood
            test, and confirm the final plan. This is the moment to adjust the hairline
            design, talk through your future loss risk, and align expectations.
          </p>
        </div>
        <div>
          <p className="font-semibold text-sky">3 Day 2 · 6 to 8 Hours</p>
          <h3 className="mt-1 font-semibold">The Procedure</h3>
          <p className="mt-2 text-sm leading-7 text-muted">
            The surgery is performed under local anaesthetic and splits into two phases,
            extracting the grafts and implanting them. By evening the work is done and you
            head back to the hotel with a cap and clear washing instructions.
          </p>
        </div>
        <div>
          <p className="font-semibold text-sky">4 Day 3 · Before Flying Home</p>
          <h3 className="mt-1 font-semibold">First Wash & Final Check</h3>
          <p className="mt-2 text-sm leading-7 text-muted">
            You return to us for the first hair wash, performed by our medical team so you
            can see how it is done properly. You leave with the products and instructions you
            need for the next two weeks.
          </p>
        </div>
        <div>
          <p className="font-semibold text-sky">5 12 Months of Follow-Up</p>
          <h3 className="mt-1 font-semibold">Aftercare & Growth</h3>
          <p className="mt-2 text-sm leading-7 text-muted">
            Through the first ten to fourteen days the scalp should not be scratched. New
            growth shows from months three to six, and the full result settles over twelve to
            eighteen months. Remote photo check-ins continue across the year.
          </p>
        </div>
      </div>
    </section>
  );
}

function WhyPatients() {
  return (
    <section className="bg-navy px-4 py-16 text-white">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold md:text-4xl">Why Patients Choose Misk Hair Clinic?</h2>
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[280px_1fr]">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/figma/hero-doctors.png"
              alt="Clinic founders"
              className="h-64 w-full rounded-2xl bg-[#e8f3fb] object-contain object-bottom"
            />
            <p className="mt-3 text-xs text-white/75">
              Our founders: Dr Mahdi Mhiri (left) and Dr. Mohamed Mhiri (right).
            </p>
            <div className="mt-4">
              <EnquireButton />
            </div>
          </div>
          <div>
            <div className="grid gap-6 rounded-2xl bg-navy-mid p-6 sm:grid-cols-3">
              <Stat n="30,000+" l="procedures since 2018" />
              <Stat n="~5,000" l="patients a year" />
              <Stat n="90 – 95%" l="success rate" />
            </div>
            <p className="mt-6 text-sm leading-7 text-white/80">
              Since opening in 2018 we have carried out more than 30,000 procedures. We treat
              around 5,000 patients a year, roughly a third of them from the United States,
              and report a 90 to 95% success rate, figures cited in NPR&apos;s 2025 coverage
              of the Tunisia hair transplant industry that named our co-founder Dr. Mohamed
              Mhiri.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <InfoCard
                title="Doctor-Led"
                body="We were founded by medical doctors, and our operations are led by the medical team rather than handed wholesale to technicians. Hairline design and the key surgical steps are performed by named surgeons, including Dr. Mohamed Mhiri and Dr Mahdi Mhiri."
              />
              <InfoCard
                title="Accreditation"
                body="On accreditation, we hold a TEMOS A-Rating Accreditation, the first ever awarded to a hair transplant clinic anywhere in the world and still the only one in Tunisia."
              />
              <InfoCard
                title="Independent Scrutiny"
                body="That accountability is also why we have opened our doors to outside scrutiny rather than only our own marketing. The BBC filmed a documentary following a UK patient's full treatment with us from consultation through to regrowth."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="px-4 py-16">
      <Eyebrow>Hair Transplant Tunisia</Eyebrow>
      <H2>Frequently Asked Questions</H2>
      <div className="mx-auto mt-10 max-w-5xl">
        <FaqGrid />
      </div>
    </section>
  );
}

function Eyebrow({ children, align = "center" }: { children: string; align?: "center" | "left" }) {
  return (
    <p className={`text-sky ${align === "center" ? "text-center" : ""}`}>{children}</p>
  );
}

function H2({ children }: { children: string }) {
  return <h2 className="mt-2 text-center text-3xl font-bold md:text-4xl">{children}</h2>;
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-sky">{label}</p>
      <p className="text-muted">{value}</p>
    </div>
  );
}

function Step({
  n,
  title,
  heading,
  body,
}: {
  n?: string;
  title: string;
  heading?: string;
  body: string;
}) {
  return (
    <div>
      {n && <p className="font-semibold">{n} Before You Fly</p>}
      <h3 className="mt-1 font-semibold">{heading || title}</h3>
      <p className="mt-2 text-sm leading-7 text-muted">{body}</p>
    </div>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div>
      <p className="text-3xl font-bold">{n}</p>
      <p className="text-sm text-sky">{l}</p>
    </div>
  );
}

function InfoCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl bg-navy-deep/50 p-5">
      <p className="text-center text-sm font-semibold text-sky">{title}</p>
      <p className="mt-3 text-sm leading-6 text-white/80">{body}</p>
    </div>
  );
}
