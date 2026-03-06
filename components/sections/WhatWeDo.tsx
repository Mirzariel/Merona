function GaugeIcon() {
  return (
    <svg className="pillarIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

function WaveIcon() {
  return (
    <svg className="pillarIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0" />
    </svg>
  );
}

function LayersIcon() {
  return (
    <svg className="pillarIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  );
}

export function WhatWeDo() {
  return (
    <section className="section" id="solutions">
      <div className="container">
        <p className="eyebrow">Solusi</p>
        <h2 className="sectionTitle">Produk dan pembelajaran dalam satu alur</h2>
        <p className="sectionDesc">
          MERONA menggabungkan pengembangan modul daya, materi belajar, dan dokumentasi teknis agar proses eksplorasi
          hardware terasa lebih cepat dari tahap prototyping sampai validasi.
        </p>

        <div className="pillarGrid">
          <div className="pillar fadeUp">
            <GaugeIcon />
            <h3>Produk yang terukur</h3>
            <p>
              Setiap modul dirancang dengan fokus pada ripple rendah, performa stabil, dan data teknis yang bisa dipakai
              sebagai dasar keputusan desain.
            </p>
          </div>
          <div className="pillar fadeUp">
            <WaveIcon />
            <h3>Tutorial yang aplikatif</h3>
            <p>
              Tutorial disusun langkah demi langkah supaya pemula tetap bisa mengikuti konfigurasi toolchain, wiring,
              hingga penulisan kode tanpa merasa tersesat.
            </p>
          </div>
          <div className="pillar fadeUp">
            <LayersIcon />
            <h3>Alur belajar yang terhubung</h3>
            <p>
              Pengunjung bisa memahami konteks teknis, melihat produk yang relevan, lalu melanjutkan ke implementasi
              nyata melalui seri tutorial yang berkembang.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
