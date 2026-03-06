import Link from "next/link";

import { TutorialCard } from "@/components/TutorialCard";
import { featuredTutorials } from "@/data/tutorials";

export function TutorialShowcase() {
  return (
    <section className="section" id="tutorials">
      <div className="container">
        <div className="sectionIntroRow">
          <div>
            <p className="eyebrow">Tutorial</p>
            <h2 className="sectionTitle">Belajar langsung dari studi kasus yang relevan</h2>
            <p className="sectionDesc">
              MERONA tidak hanya menampilkan produk. Kami juga menyiapkan panduan praktis agar proses belajar elektronika,
              embedded, dan integrasi hardware terasa lebih terarah.
            </p>
          </div>

          <Link className="btn btnOutline sectionAction" href="/tutorial">
            Lihat Semua Tutorial
          </Link>
        </div>

        <div className="tutorialGrid">
          {featuredTutorials.map((tutorial) => (
            <TutorialCard key={tutorial.id} tutorial={tutorial} />
          ))}
        </div>
      </div>
    </section>
  );
}
