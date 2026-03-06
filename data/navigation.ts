export type SiteNavItem = {
  label: string;
  sectionId?: string;
  href?: string;
};

export const siteNavItems: SiteNavItem[] = [
  { label: "Solusi", sectionId: "solutions" },
  { label: "Tutorial", sectionId: "tutorials", href: "/tutorial" },
  { label: "Produk", sectionId: "products" },
  { label: "Engineering", sectionId: "engineering" },
  { label: "Tentang", sectionId: "about" },
  { label: "Kontak", sectionId: "contact" },
];
