import { companyProfile } from "@/data/company";
import { buckProducts, boostProducts, type Product } from "@/data/products";

const genericProblems = [
  "Ripple output terlalu tinggi saat diberi beban, sehingga sensor dan MCU mudah terganggu",
  "Layout switching tidak rapi dan memicu EMI ke rangkaian di sekitarnya",
  "Proteksi input minim untuk skenario polaritas terbalik atau lonjakan tegangan",
  "Thermal design tidak siap untuk pemakaian kontinu pada arus nominal",
  "Dokumentasi teknis kurang lengkap, sehingga sulit divalidasi sebelum integrasi",
];

function ProductEntry({ product }: { product: Product }) {
  return (
    <article className="productCard fadeUp">
      <div className="productCardHeader">
        <p className="productCode">{product.code}</p>
        <span className="productBadge">{product.category}</span>
      </div>
      <p className="productName">{product.name}</p>
      <dl className="specTable">
        <div className="specRow">
          <dt>Input</dt>
          <dd>{product.input}</dd>
        </div>
        <div className="specRow">
          <dt>Output</dt>
          <dd>{product.output}</dd>
        </div>
        <div className="specRow">
          <dt>Current</dt>
          <dd>{product.current}</dd>
        </div>
        <div className="specRow">
          <dt>Efficiency</dt>
          <dd>{product.efficiency}</dd>
        </div>
        <div className="specRow">
          <dt>Ripple</dt>
          <dd>{product.ripple}</dd>
        </div>
      </dl>
      <p className="productTagline">{product.tagline}</p>
      <div className="productActions">
        <a className="btn btnOutline btnSmall" href={companyProfile.whatsappUrl} rel="noreferrer" target="_blank">
          Konsultasi Produk
        </a>
      </div>
    </article>
  );
}

export function FeaturedProduct() {
  return (
    <section className="section" id="products">
      <div className="container">
        <p className="eyebrow">Produk</p>
        <h2 className="sectionTitle">Modul daya yang siap dipakai untuk sistem nyata</h2>
        <p className="sectionDesc">
          Kami merancang modul buck dan boost untuk kebutuhan prototyping maupun implementasi yang membutuhkan suplai daya
          lebih bersih, stabil, dan mudah dipelajari karakteristiknya.
        </p>

        <div className="problemBlock fadeUp" style={{ marginTop: "3rem" }}>
          <h3>Masalah umum pada modul generik</h3>
          <ul className="problemList">
            {genericProblems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <h3 className="productLineHeading buck">Buck Series</h3>
        <div className="productGrid">
          {buckProducts.map((p) => (
            <ProductEntry key={p.id} product={p} />
          ))}
        </div>

        <h3 className="productLineHeading boost">Boost Series</h3>
        <div className="productGrid">
          {boostProducts.map((p) => (
            <ProductEntry key={p.id} product={p} />
          ))}
        </div>

        <div className="sectionClosingNote">
          <p>
            Butuh bantuan memilih modul yang sesuai dengan beban, tegangan input, atau target ripple? Tim MERONA bisa
            bantu arahkan kebutuhan Anda.
          </p>
          <a className="btn btnPrimary" href="#contact">
            Minta Rekomendasi
          </a>
        </div>
      </div>
    </section>
  );
}
