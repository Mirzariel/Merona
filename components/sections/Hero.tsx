export function Hero() {
  return (
    <section className="hero container">
      <p className="eyebrow">MERONA Electronics Lab</p>
      <h1 className="heroHeadline">
        Belajar Elektronika.
        <br />
        Bangun Sistem yang Lebih Stabil.
      </h1>
      <p className="heroSub">
        Dari modul daya presisi sampai tutorial STM32 yang mudah diikuti, MERONA membantu Anda merancang, memahami, dan
        menguji sistem embedded dengan alur yang lebih jelas.
      </p>
      <div className="heroHighlights">
        <span>Tutorial praktis STM32</span>
        <span>Modul daya low-noise</span>
        <span>Siap dipakai untuk belajar dan prototyping</span>
      </div>
      <div className="heroActions">
        <a className="btn btnPrimary" href="/tutorial">
          Mulai dari Tutorial
        </a>
        <a className="btn btnOutline" href="#products">
          Lihat Produk
        </a>
      </div>
    </section>
  );
}
