function PcbIcon() {
  return (
    <svg className="engIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="18" rx="1" />
      <path d="M7 8h3v3H7z" />
      <path d="M14 8h3v3h-3z" />
      <path d="M7 14h10" />
      <path d="M7 17h5" />
    </svg>
  );
}

function FilterIcon() {
  return (
    <svg className="engIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  );
}

function ThermIcon() {
  return (
    <svg className="engIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg className="engIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

const items = [
  {
    icon: <PcbIcon />,
    title: "Layout PCB yang dipikirkan matang",
    desc: "Jalur arus tinggi dibuat ringkas dan loop switching diperkecil agar noise bisa ditekan sejak sumbernya.",
  },
  {
    icon: <FilterIcon />,
    title: "Filtering input yang lebih aman",
    desc: "Filter LC di sisi input membantu menahan gangguan konduksi sebelum menjalar ke sistem utama.",
  },
  {
    icon: <ThermIcon />,
    title: "Arsitektur termal yang realistis",
    desc: "Pembuangan panas diperhitungkan untuk penggunaan kontinu agar modul tetap berada dalam batas kerja yang aman.",
  },
  {
    icon: <ShieldIcon />,
    title: "Proteksi yang relevan di lapangan",
    desc: "Proteksi polaritas terbalik, transient, dan arus berlebih membantu modul lebih siap dipakai di lingkungan nyata.",
  },
];

export function EngineeringApproach() {
  return (
    <section className="section" id="engineering">
      <div className="container">
        <p className="eyebrow">Engineering</p>
        <h2 className="sectionTitle">Dirancang dengan pertimbangan teknis yang jelas</h2>
        <p className="sectionDesc">
          Setiap keputusan desain diarahkan untuk menjaga kestabilan output, mempermudah integrasi, dan mengurangi risiko
          error saat sistem mulai diberi beban nyata.
        </p>

        <div className="engGrid">
          {items.map((item) => (
            <div className="engItem fadeUp" key={item.title}>
              {item.icon}
              <div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
