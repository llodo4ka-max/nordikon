import { useState } from "react";
import { Home, Hammer, BriefcaseBusiness, Wrench } from "lucide-react";

const logoSrc = "data:image/webp;base64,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";

const services = {
  en: [
    {
      title: "Custom Home Building",
      cta: "Learn More",
      icon: Home,
    },
    {
      title: "Renovations & Remodeling",
      cta: "Learn More",
      icon: Hammer,
    },
    {
      title: "Kitchen & Bathroom Renovations",
      cta: "Learn More",
      icon: Wrench,
    },
    {
      title: "Commercial Construction",
      cta: "Learn More",
      icon: BriefcaseBusiness,
    },
  ],
  fr: [
    {
      title: "Construction de maisons sur mesure",
      cta: "En savoir plus",
      icon: Home,
    },
    {
      title: "Rénovations et remodelage",
      cta: "En savoir plus",
      icon: Hammer,
    },
    {
      title: "Rénovations de cuisines et salles de bain",
      cta: "En savoir plus",
      icon: Wrench,
    },
    {
      title: "Construction commerciale",
      cta: "En savoir plus",
      icon: BriefcaseBusiness,
    },
  ],
};

export default function NordikonConstructionWebsite() {
  const [language, setLanguage] = useState("en");

  const copy = {
    en: {
      nav: { home: "Home", services: "Services", about: "About", process: "Process", contact: "Contact" },
      quote: "Get a Quote",
      subtitle: "Entrepreneur General",
      heroTitle1: "Your Trusted",
      heroTitle2: "General Contractor",
      heroText: "High-end residential and commercial construction and renovation across Montreal, West Island, Laval, South Shore and surrounding areas.",
      licensed: "RBQ Licensed",
      insured: "Insured",
      freeEstimates: "Free Estimates",
      servicesTitle: "Our Services",
      servicesText: "Premium construction and renovation solutions",
      aboutEyebrow: "About Us",
      aboutTitle1: "Building Excellence",
      aboutTitle2: "in Montreal",
      aboutText:
        "At Nordikon, we deliver high-quality construction and renovation services across Montreal and surrounding areas. We specialize in kitchens, bathrooms, full home renovations, and commercial projects, with a focus on organization, precision, and a seamless client experience.",
      rbqLabel: "RBQ Licence",
    },
    fr: {
      nav: { home: "Accueil", services: "Services", about: "À propos", process: "Processus", contact: "Contact" },
      quote: "Soumission gratuite",
      subtitle: "Entrepreneur général",
      heroTitle1: "Entrepreneur général",
      heroTitle2: "de confiance à Montréal",
      heroText: "Rénovation résidentielle et commerciale haut de gamme, clé en main à Montréal, Laval, Rive-Sud et l’Ouest-de-l’Île.",
      licensed: "Licencié RBQ",
      insured: "Assuré",
      freeEstimates: "Soumissions gratuites",
      servicesTitle: "Nos services",
      servicesText: "Travaux de construction et de rénovation de qualité supérieure",
      aboutEyebrow: "À propos",
      aboutTitle1: "Un travail bien fait,",
      aboutTitle2: "du début à la fin",
      aboutText:
        "Chez Nordikon, on gère vos projets de rénovation et de construction avec rigueur et transparence. Spécialisés en cuisines, salles de bain et rénovations complètes, on offre un service clé en main à Montréal, Laval, la Rive-Sud et l’Ouest-de-l’Île.",
      rbqLabel: "RBQ",
    },
  };

  const t = copy[language];

  const formCopy = {
    en: {
      title: "Request a Quote",
      subtitle: "Tell us about your project and we’ll get back to you as soon as possible.",
      name: "Full Name",
      phone: "Phone Number",
      email: "Email Address",
      area: "Project Area",
      details: "Project Details",
      areaOptions: ["Montreal", "West Island", "Laval", "South Shore", "Other surrounding area"],
      placeholderDetails: "Kitchen renovation, bathroom remodel, full renovation, commercial work, timeline, and any details that can help us prepare your quote.",
      submit: "Send Request",
    },
    fr: {
      title: "Demande de soumission",
      subtitle: "Parlez-nous de votre projet et nous vous répondrons dès que possible.",
      name: "Nom complet",
      phone: "Numéro de téléphone",
      email: "Adresse courriel",
      area: "Secteur du projet",
      details: "Détails du projet",
      areaOptions: ["Montréal", "Ouest-de-l’Île", "Laval", "Rive-Sud", "Autre secteur"],
      placeholderDetails: "Cuisine, salle de bain, rénovation complète, projet commercial, échéancier et tout détail utile pour préparer votre soumission.",
      submit: "Envoyer la demande",
    },
  };

  const f = formCopy[language];

  return (
    <div className="min-h-screen bg-[#6f7479] text-white">
      <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.10),_transparent_38%),linear-gradient(180deg,_#7c8186_0%,_#676c72_18%,_#6a6f75_52%,_#62676d_100%)]">
        <div className="absolute inset-0 pointer-events-none opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.14)_0.8px,transparent_0.8px)] [background-size:16px_16px]" />

        <header className="relative border-b border-white/10 bg-black/10 backdrop-blur-sm">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
            <div className="flex items-center gap-4">
              <img src={logoSrc} alt="Nordikon Entrepreneur Général logo" className="h-16 w-auto md:h-20" />
            </div>

            <nav className="hidden items-center gap-9 text-lg text-white/90 md:flex">
              <a href="#home" className="transition hover:text-white">{t.nav.home}</a>
              <a href="#services" className="transition hover:text-white">{t.nav.services}</a>
              <a href="#about" className="transition hover:text-white">{t.nav.about}</a>
              <a href="#process" className="transition hover:text-white">{t.nav.process}</a>
              <a href="#contact-form" className="transition hover:text-white">{t.nav.contact}</a>
            </nav>

            <div className="flex items-center gap-3">
              <div className="hidden rounded-full border border-white/20 bg-white/5 p-1 md:flex">
                <button
                  onClick={() => setLanguage("en")}
                  className={`rounded-full px-3 py-1.5 text-sm transition ${language === "en" ? "bg-white text-[#4b4f55]" : "text-white/75 hover:text-white"}`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLanguage("fr")}
                  className={`rounded-full px-3 py-1.5 text-sm transition ${language === "fr" ? "bg-white text-[#4b4f55]" : "text-white/75 hover:text-white"}`}
                >
                  FR
                </button>
              </div>

              <a
                href="#contact-form"
                className="hidden rounded-xl border border-white/50 px-6 py-3 text-lg text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition hover:bg-white/10 md:inline-flex"
              >
                {t.quote}
              </a>
            </div>
          </div>
        </header>

        <main id="home" className="relative">
          <section className="mx-auto max-w-7xl px-6 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24">
            <div className="max-w-4xl">
              <h1 className="text-5xl font-light uppercase leading-[0.95] tracking-tight text-white md:text-7xl xl:text-[92px]">
                {t.heroTitle1}
                <br />
                {t.heroTitle2}
              </h1>

              <p className="mt-6 max-w-3xl text-xl leading-10 text-white/85 md:text-[25px] md:leading-[1.55]">
                {t.heroText}
              </p>

              <div className="mt-8 max-w-5xl border-y border-white/15 py-4 text-base uppercase tracking-[0.16em] text-white/90 md:text-[21px]">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                  <span>✓ {t.licensed}</span>
                  <span className="hidden text-white/20 md:inline">|</span>
                  <span>✓ {t.insured}</span>
                  <span className="hidden text-white/20 md:inline">•</span>
                  <span>{t.freeEstimates}</span>
                  <span className="hidden text-white/20 md:inline">|</span>
                  <span className="text-white/75">5851-4258-01</span>
                </div>
              </div>

              <div className="mt-10">
                <div className="mb-6 text-sm uppercase tracking-[0.18em] text-white/70">
                  Montreal • West Island • Laval • South Shore
                </div>
                <a
                  href="#contact-form"
                  className="inline-flex rounded-xl bg-white px-10 py-4 text-2xl font-medium text-[#44484d] shadow-[0_14px_35px_rgba(0,0,0,0.28)] transition hover:-translate-y-0.5"
                >
                  {t.quote}
                </a>
              </div>
            </div>
          </section>

          <section id="services" className="border-y border-black/15 bg-black/10 py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-6 md:px-10">
              <div className="text-center">
                <h2 className="text-4xl font-light uppercase tracking-[0.06em] md:text-6xl">{t.servicesTitle}</h2>
                <p className="mt-4 text-xl text-white/80 md:text-[28px]">{t.servicesText}</p>
              </div>

              <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                {services[language].map((service) => {
                  const Icon = service.icon;
                  return (
                    <div
                      key={service.title}
                      className="rounded-xl border border-white/15 bg-white/[0.03] px-6 py-10 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                    >
                      <Icon className="mx-auto h-14 w-14 text-white/85" strokeWidth={1.8} />
                      <h3 className="mt-6 text-[22px] font-normal leading-8 text-white md:min-h-[96px]">
                        {service.title}
                      </h3>
                      
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <section id="about" className="border-b border-black/15 py-16 md:py-20">
            <div className="mx-auto grid max-w-7xl gap-10 px-6 md:px-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
              <div>
                <div className="text-2xl uppercase tracking-[0.08em] text-white/85 md:text-[42px]">{t.aboutEyebrow}</div>
                <h2 className="mt-6 text-4xl font-light leading-tight md:text-[58px]">
                  {t.aboutTitle1}
                  <br />
                  {t.aboutTitle2}
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-10 text-white/78 md:text-[22px] md:leading-[1.8]">
                  {t.aboutText}
                </p>
              </div>

              <div className="overflow-hidden rounded-xl border border-white/15 bg-white/5 shadow-[0_20px_60px_rgba(0,0,0,0.18)]">
                <div className="aspect-[16/10] bg-[linear-gradient(135deg,rgba(255,255,255,0.16),rgba(255,255,255,0.04)),radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.14),transparent_35%),linear-gradient(135deg,#c9ccd1,#8f949a_46%,#6f7479_100%)]" />
              </div>
            </div>
          </section>
                  <section id="contact-form" className="border-b border-black/15 bg-black/10 py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-6 md:px-10">
              <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
                <div>
                  <div className="text-2xl uppercase tracking-[0.08em] text-white/85 md:text-[42px]">
                    {f.title}
                  </div>
                  <p className="mt-5 max-w-xl text-lg leading-9 text-white/78 md:text-[22px] md:leading-[1.8]">
                    {f.subtitle}
                  </p>
                  <div className="mt-8 space-y-3 text-white/72">
                    <div className="text-white/90 font-medium">RBQ 5851-4258-01 • Assuré</div>
                    <div><a href="tel:+15148128509" className="underline decoration-white/30 hover:decoration-white">(514) 812-8509</a></div>
                    <div><a href="mailto:info@nordikonconstruction.ca" className="underline decoration-white/30 hover:decoration-white">info@nordikonconstruction.ca</a></div>
                    <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-white/80">
                      “Travail impeccable, respect des délais et communication claire.”
                      <div className="mt-2 text-white/60">— Client, Montréal</div>
                    </div>
                  </div>
                </div>

                <form action="https://formspree.io/f/xnqedzvw" method="POST" className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] md:p-8">
                  <input type="hidden" name="_subject" value="New Nordikon Website Lead" />
                  <input type="hidden" name="_template" value="table" />
                  <input type="hidden" name="_captcha" value="false" />
                  <div className="grid gap-5 md:grid-cols-2">
                    <label className="block">
                      <span className="mb-2 block text-sm uppercase tracking-[0.14em] text-white/70">{f.name}</span>
                      <input name="name" required type="text"
                        className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white placeholder:text-white/35 outline-none transition focus:border-white/35 focus:bg-white/12"
                        placeholder={f.name}
                      />
                    </label>

                    <label className="block">
                      <span className="mb-2 block text-sm uppercase tracking-[0.14em] text-white/70">{f.phone}</span>
                      <input
                        name="phone" required
                        type="tel"
                        className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white placeholder:text-white/35 outline-none transition focus:border-white/35 focus:bg-white/12"
                        placeholder={f.phone}
                      />
                    </label>

                    <label className="block">
                      <span className="mb-2 block text-sm uppercase tracking-[0.14em] text-white/70">{f.email}</span>
                      <input
                        name="email" required
                        type="email"
                        className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white placeholder:text-white/35 outline-none transition focus:border-white/35 focus:bg-white/12"
                        placeholder={f.email}
                      />
                    </label>

                    <label className="block">
                      <span className="mb-2 block text-sm uppercase tracking-[0.14em] text-white/70">{f.area}</span>
                      <select name="area" required className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-white/35 focus:bg-white/12">
                        {f.areaOptions.map((option) => (
                          <option key={option} value={option} className="bg-[#5b6166] text-white">
                            {option}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2 mt-5">
                  <label className="block">
                    <span className="mb-2 block text-sm uppercase tracking-[0.14em] text-white/70">Budget</span>
                    <select name="budget" className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-white/35 focus:bg-white/12">
                      {["<$10k","$10k–$25k","$25k–$50k","$50k+"].map(v => (
                        <option key={v} value={v} className="bg-[#5b6166] text-white">{v}</option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm uppercase tracking-[0.14em] text-white/70">Timeline</span>
                    <select name="timeline" className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-white/35 focus:bg-white/12">
                      {["ASAP","1–3 months","3–6 months","Planning"].map(v => (
                        <option key={v} value={v} className="bg-[#5b6166] text-white">{v}</option>
                      ))}
                    </select>
                  </label>
                </div>

                  <label className="mt-5 block">
                    <span className="mb-2 block text-sm uppercase tracking-[0.14em] text-white/70">{f.details}</span>
                    <textarea name="details"
                      rows={6}
                      className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white placeholder:text-white/35 outline-none transition focus:border-white/35 focus:bg-white/12"
                      placeholder={f.placeholderDetails}
                    />
                  </label>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="text-xs uppercase tracking-[0.18em] text-white/60">Réponse rapide • Same-day reply</div>
                    <div className="text-sm text-white/55">Montreal • West Island • Laval • South Shore</div>
                    <button type="submit" aria-label="Submit quote request"
                      className="inline-flex rounded-xl bg-white px-8 py-3 text-lg font-medium text-[#44484d] shadow-[0_14px_35px_rgba(0,0,0,0.22)] transition hover:-translate-y-0.5"
                    >
                      {f.submit}
                    </button>
                  </div>
                <input type="hidden" name="_subject" value="New Nordikon Website Lead" />
                  </form>
              </div>
            </div>
          </section>
        </main>

        <footer id="contact" className="border-t border-white/10 py-12">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-center md:px-10 lg:flex-row lg:text-left">
            <div className="flex items-center gap-4">
              <img src={logoSrc} alt="Nordikon Entrepreneur Général logo" className="h-14 w-auto opacity-95" />
            </div>

            <div className="text-sm text-white/70 md:text-base">
              {t.rbqLabel} 5851-4258-01 • (514) 812-8509 • info@nordikonconstruction.ca
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
