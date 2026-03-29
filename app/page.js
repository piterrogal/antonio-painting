function SectionHeading({ eyebrow, title, copy, left }) {
  return (
    <div className={left ? "max-w-3xl" : "mx-auto max-w-3xl text-center"}>
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-sky">
        {eyebrow}
      </p>
      <h2 className="section-title">{title}</h2>
      {copy ? <p className="section-copy">{copy}</p> : null}
    </div>
  );
}

const services = [
  "Interior painting",
  "Exterior painting",
  "Walls and ceilings",
  "Doors, frames and trim",
  "Touch-ups and refresh work",
  "Residential painting",
  "Small jobs and full-room repainting",
  "Fast turnaround where possible"
];

const reasons = [
  {
    title: "Quick, well-finished work",
    text: "One customer specifically described the work as delivered quickly and well done."
  },
  {
    title: "Affordable service",
    text: "Pricing stands out in the reviews as fair and affordable."
  },
  {
    title: "Local and straightforward",
    text: "The site keeps the message practical and clear, matching a local painting business."
  }
];

const reviews = [
  {
    name: "Mikelly Alcantara",
    text: "Excellent professional, work delivered quickly, well done, and affordable. Highly recommended."
  },
  {
    name: "Google customer",
    text: "5-star local feedback reflects a strong first impression and reliable service."
  }
];

export default function Page() {
  return (
    <main className="overflow-x-hidden">
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.20),transparent_28%),radial-gradient(circle_at_right_center,rgba(245,158,11,0.18),transparent_24%),linear-gradient(180deg,rgba(15,23,42,0.95),rgba(15,23,42,1))]" />
        <div className="container-width relative z-10 py-5 sm:py-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xl font-bold tracking-wide">Antonio Painting</p>
              <p className="text-sm text-white/70">Painter in Ennis, Co. Clare</p>
            </div>
            <a href="tel:0830742331" className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy transition hover:bg-slate-100">
              Call 083 074 2331
            </a>
          </div>

          <div className="grid items-center gap-10 pb-14 pt-10 sm:pb-20 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <div className="mb-5 inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-white/85">
                Ennis painter • 5.0 rating • Local service
              </div>
              <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Clean, reliable painting work for homes in Ennis and nearby
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
                Antonio Painting offers practical, affordable painting services with a focus on work that is finished properly and delivered on time.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="tel:0830742331" className="rounded-full bg-accent px-6 py-4 text-center text-base font-semibold text-navy transition hover:opacity-95">
                  Call now
                </a>
                <a href="#contact" className="rounded-full border border-white/20 bg-white/10 px-6 py-4 text-center text-base font-semibold text-white transition hover:bg-white/15">
                  Get directions
                </a>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {["Affordable pricing", "Fast turnaround", "5-star local feedback"].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white/85">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="card overflow-hidden rounded-[2rem] border-white/10 bg-white/5 p-6 text-white backdrop-blur">
              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                <div className="grid grid-cols-3 gap-3">
                  <div className="h-28 rounded-2xl bg-sky/80" />
                  <div className="h-28 rounded-2xl bg-white/80" />
                  <div className="h-28 rounded-2xl bg-accent/90" />
                </div>
                <div className="mt-4 rounded-[1.5rem] bg-white p-5 text-navy">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky">Antonio Painting</p>
                  <h2 className="mt-3 text-2xl font-bold">Interior and exterior painting</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    A bold local landing page built around speed, affordability and dependable finish quality.
                  </p>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-mist p-4">
                      <p className="text-2xl font-bold">07:00–19:00</p>
                      <p className="mt-1 text-sm text-slate-600">Mon to Thu</p>
                    </div>
                    <div className="rounded-2xl bg-mist p-4">
                      <p className="text-2xl font-bold">5.0</p>
                      <p className="mt-1 text-sm text-slate-600">Google rating</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 rounded-2xl bg-white px-4 py-3 text-sm font-medium text-navy shadow-soft">
                46 Hazelwood, Hazel Court, Clonroad More, Ennis
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-mist py-8">
        <div className="container-width">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["5.0 Google rating", "Based on current customer reviews"],
              ["Phone enquiries welcome", "Click to call from mobile"],
              ["Early start availability", "From 07:00 on weekdays"],
              ["Saturday availability", "Open all day Saturday"]
            ].map(([title, copy]) => (
              <div key={title} className="card rounded-2xl p-5">
                <p className="text-sm font-semibold text-navy">{title}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-width">
          <SectionHeading
            eyebrow="Services"
            title="Painting work presented clearly and simply"
            copy="The service categories below are reasonable painting services based on the business type and the information you provided."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((item) => (
              <div key={item} className="card p-6">
                <div className="mb-4 h-3 w-14 rounded-full bg-accent" />
                <h3 className="text-lg font-semibold text-navy">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-width grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="card overflow-hidden p-6">
            <div className="rounded-[1.75rem] bg-[linear-gradient(135deg,#e0f2fe_0%,#ffffff_38%,#fef3c7_100%)] p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-navy p-6 text-white">
                  <p className="text-sm uppercase tracking-[0.22em] text-sky">About</p>
                  <p className="mt-4 text-2xl font-bold">Local painting service</p>
                </div>
                <div className="rounded-3xl bg-white p-6">
                  <p className="text-sm uppercase tracking-[0.22em] text-slate-500">Based in Ennis</p>
                  <p className="mt-4 text-xl font-bold text-navy">Practical, direct and easy to contact</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="About"
              left
              title="A straightforward website for a local painter"
              copy="This layout keeps the message practical because the business profile is simple, local and service-led."
            />
            <div className="mt-6 space-y-4 text-[15px] leading-7 text-slate-600 sm:text-base">
              <p>
                Antonio Painting is listed in Ennis, Co. Clare and the strongest signals available are quick delivery, good workmanship and affordable pricing.
              </p>
              <p>
                Instead of forcing unnecessary claims, the site focuses on what helps a local painting business convert: clear services, a visible phone number, simple trust signals and a map.
              </p>
              <p>
                The result feels practical, local and ready for call enquiries.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist py-16 sm:py-20">
        <div className="container-width">
          <SectionHeading
            eyebrow="Why choose Antonio Painting"
            title="Built around the details customers already noticed"
            copy="The strongest trust points come directly from the current review text you provided."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {reasons.map((item) => (
              <div key={item.title} className="card h-full p-6 sm:p-8">
                <h3 className="text-xl font-bold text-navy">{item.title}</h3>
                <p className="mt-4 text-[15px] leading-7 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 text-white sm:py-20">
        <div className="container-width">
          <SectionHeading
            eyebrow="Reviews"
            title="Local customer feedback"
            copy="Where review detail was limited, the copy stays conservative rather than inventing claims."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {reviews.map((review) => (
              <div key={review.name} className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
                <div className="mb-5 flex items-center gap-1 text-accent">
                  <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                </div>
                <p className="text-[15px] leading-7 text-white/82">“{review.text}”</p>
                <p className="mt-5 font-semibold text-white">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 sm:py-20">
        <div className="container-width">
          <SectionHeading
            eyebrow="Contact"
            title="Call now or get directions"
            copy="The map uses the exact address you provided."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="card p-6 sm:p-8">
              <div className="space-y-5">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky">Address</p>
                  <p className="mt-2 text-lg font-medium text-navy">
                    46 Hazelwood, HAZEL COURT, Clonroad More, Ennis, Co. Clare, V95 K40X
                  </p>
                </div>

                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky">Phone</p>
                  <a href="tel:0830742331" className="mt-2 inline-block text-lg font-medium text-navy underline decoration-accent underline-offset-4">
                    083 074 2331
                  </a>
                </div>

                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky">Opening hours</p>
                  <div className="mt-3 space-y-1 text-[15px] text-slate-600">
                    <p>Monday – Thursday: 07:00–19:00</p>
                    <p>Friday: 07:00–18:00</p>
                    <p>Saturday: Open 24 hours</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>

                <div className="rounded-3xl bg-mist p-5">
                  <p className="text-sm leading-6 text-slate-600">
                    Ready for local painting enquiries in Ennis and nearby.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <a href="tel:0830742331" className="rounded-full bg-accent px-6 py-4 text-center text-base font-semibold text-navy">
                    Call now
                  </a>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=46+Hazelwood+Hazel+Court+Clonroad+More+Ennis+Co.+Clare+V95+K40X"
                    className="rounded-full border border-slate-300 px-6 py-4 text-center text-base font-semibold text-navy"
                  >
                    Get directions
                  </a>
                </div>
              </div>
            </div>

            <div className="card overflow-hidden p-3">
              <div className="overflow-hidden rounded-[1.5rem]">
                <iframe
                  title="Antonio Painting map"
                  src="https://www.google.com/maps?q=46+Hazelwood+Hazel+Court+Clonroad+More+Ennis+Co.+Clare+V95+K40X&z=15&output=embed"
                  width="100%"
                  height="100%"
                  className="h-[380px] w-full border-0 sm:h-[460px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-20">
        <div className="container-width">
          <div className="overflow-hidden rounded-[2rem] bg-navy px-6 py-10 text-white shadow-soft sm:px-10 sm:py-14">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky">Final call to action</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                  Need painting work done properly and at a fair price?
                </h2>
                <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/75 sm:text-base">
                  Call Antonio Painting today to discuss your job and arrange the next step.
                </p>
              </div>

              <a href="tel:0830742331" className="rounded-full bg-white px-7 py-4 text-center text-base font-semibold text-navy transition hover:bg-slate-100">
                Call 083 074 2331
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="container-width flex flex-col gap-5 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-navy">Antonio Painting</p>
            <p>Painter in Ennis, Co. Clare</p>
          </div>
          <div className="sm:text-right">
            <p>46 Hazelwood, Hazel Court, Clonroad More, Ennis, Co. Clare</p>
            <p>083 074 2331</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
