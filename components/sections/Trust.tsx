function CheckIcon() {
  return (
    <svg className="trustCheck" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

const trustPoints = [
  "Pendekatan desain diarahkan ke kebutuhan sistem embedded dan otomotif, bukan sekadar demo meja kerja",
  "Karakteristik utama seperti ripple, filtering, dan perilaku beban dijelaskan dengan konteks yang lebih praktis",
  "Tutorial disusun agar pengguna baru tetap bisa mengikuti proses setup tanpa melewatkan detail penting",
  "Konten produk dan konten belajar saling terhubung sehingga pengunjung lebih mudah memahami aplikasinya",
];

export function Trust() {
  return (
    <section className="section" id="trust">
      <div className="container">
        <p className="eyebrow">Kenapa MERONA</p>
        <h2 className="sectionTitle">Dibuat untuk kebutuhan belajar dan implementasi nyata</h2>
        <p className="sectionDesc">
          Kami ingin situs ini terasa berguna dari dua sisi sekaligus: membantu Anda memahami konsep, lalu memudahkan
          transisi ke pemilihan modul yang tepat untuk sistem yang sedang dibangun.
        </p>

        <ul className="trustList">
          {trustPoints.map((point) => (
            <li className="trustItem fadeUp" key={point}>
              <CheckIcon />
              <p>{point}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
