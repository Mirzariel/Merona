import { About } from "@/components/sections/About";
import { EngineeringApproach } from "@/components/sections/EngineeringApproach";
import { FeaturedProduct } from "@/components/sections/FeaturedProduct";
import { Hero } from "@/components/sections/Hero";
import { TutorialShowcase } from "@/components/sections/TutorialShowcase";
import { Trust } from "@/components/sections/Trust";
import { WhatWeDo } from "@/components/sections/WhatWeDo";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { companyProfile } from "@/data/company";

function WaveDivider() {
  return (
    <div className="sectionDivider">
      <svg viewBox="0 0 200 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M0 10 C 20 4, 40 16, 60 10 S 100 4, 120 10 S 160 16, 180 10 L 200 10"
          stroke="currentColor"
          strokeWidth="0.8"
        />
      </svg>
    </div>
  );
}

export default function Home() {
  return (
    <div className="pageWrapper">
      <SiteHeader ctaHref="/tutorial" ctaLabel="Lihat Tutorial" isHome />

      <main>
        <Hero />
        <WaveDivider />
        <TutorialShowcase />
        <WaveDivider />
        <WhatWeDo />
        <WaveDivider />
        <FeaturedProduct />
        <WaveDivider />
        <EngineeringApproach />
        <WaveDivider />
        <Trust />
        <WaveDivider />
        <About />
        <WaveDivider />

        <section className="section" id="contact">
          <div className="container">
            <div className="sectionIntroRow">
              <div>
                <p className="eyebrow">Kontak</p>
                <h2 className="sectionTitle">Diskusikan kebutuhan belajar atau modul Anda</h2>
                <p className="sectionDesc">
                  Untuk konsultasi produk, permintaan datasheet, atau masukan topik tutorial berikutnya, hubungi MERONA
                  langsung melalui kanal berikut.
                </p>
              </div>
              <a className="btn btnOutline sectionAction" href="/tutorial">
                Jelajahi Hub Tutorial
              </a>
            </div>
            <dl className="contactGrid">
              <div className="contactItem fadeUp">
                <dt>WhatsApp</dt>
                <dd>
                  <a href={companyProfile.whatsappUrl} rel="noreferrer" target="_blank">
                    {companyProfile.whatsappLabel}
                  </a>
                </dd>
              </div>
              <div className="contactItem fadeUp">
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${companyProfile.email}`}>{companyProfile.email}</a>
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <SiteFooter isHome />
    </div>
  );
}
