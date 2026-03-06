import type { Metadata } from "next";
import Link from "next/link";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { TutorialCard } from "@/components/TutorialCard";
import { publishedTutorials, tutorials } from "@/data/tutorials";

export const metadata: Metadata = {
  title: "Hub Tutorial",
  description:
    "Kumpulan tutorial elektronika dan STM32 dari MERONA untuk membantu proses belajar hardware, firmware, dan integrasi sistem embedded.",
};

export default function TutorialPage() {
  return (
    <div className="pageWrapper">
      <SiteHeader ctaHref="/#contact" ctaLabel="Konsultasi" />

      <main className="tutorialHubMain">
        <section className="section tutorialHubHero">
          <div className="container">
            <p className="eyebrow">Tutorial Hub</p>
            <h1 className="hubTitle">Panduan praktis untuk belajar elektronika dan embedded</h1>
            <p className="hubSubtitle">
              Mulai dari dasar yang paling sering dibutuhkan saat prototyping, lalu lanjutkan ke topik yang lebih spesifik
              seiring berkembangnya seri tutorial MERONA.
            </p>

            <div className="hubSummary">
              <div className="hubSummaryCard">
                <strong>{publishedTutorials.length}</strong>
                <span>Tutorial tersedia</span>
              </div>
              <div className="hubSummaryCard">
                <strong>{tutorials.length - publishedTutorials.length}</strong>
                <span>Topik berikutnya</span>
              </div>
              <div className="hubSummaryCard">
                <strong>STM32</strong>
                <span>Fokus awal seri</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section tutorialHubSection">
          <div className="container">
            <div className="sectionIntroRow">
              <div>
                <p className="eyebrow">Koleksi</p>
                <h2 className="sectionTitle">Pilih tutorial sesuai tahap belajar Anda</h2>
                <p className="sectionDesc">
                  Kami menampilkan tutorial yang sudah siap dibaca dan preview topik yang sedang dipersiapkan agar arah
                  belajar Anda lebih jelas.
                </p>
              </div>
              <Link className="btn btnOutline sectionAction" href="/#products">
                Lihat Produk MERONA
              </Link>
            </div>

            <div className="tutorialGrid tutorialGridFull">
              {tutorials.map((tutorial) => (
                <TutorialCard key={tutorial.id} tutorial={tutorial} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
