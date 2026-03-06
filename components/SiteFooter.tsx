import Link from "next/link";

import { companyProfile } from "@/data/company";
import { siteNavItems } from "@/data/navigation";

type SiteFooterProps = {
  isHome?: boolean;
};

function resolveHref(isHome: boolean, sectionId?: string, href?: string) {
  if (isHome && sectionId) {
    return `#${sectionId}`;
  }

  if (!isHome && href) {
    return href;
  }

  if (sectionId) {
    return `/#${sectionId}`;
  }

  return href ?? "/";
}

export function SiteFooter({ isHome = false }: SiteFooterProps) {
  return (
    <footer className="footer">
      <div className="footerInner">
        <div className="footerIntro">
          <p className="footerBrand">{companyProfile.brandName}</p>
          <p className="footerTagline">{companyProfile.tagline}</p>
          <p className="footerDesc">{companyProfile.description}</p>
        </div>

        <div className="footerNavBlock">
          <p className="footerHeading">Navigasi</p>
          <ul className="footerLinks">
            {siteNavItems.map((item) => (
              <li key={item.label}>
                <Link href={resolveHref(isHome, item.sectionId, item.href)}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footerNavBlock">
          <p className="footerHeading">Kontak</p>
          <ul className="footerContactList">
            <li>
              <a href={companyProfile.whatsappUrl} rel="noreferrer" target="_blank">
                {companyProfile.whatsappLabel}
              </a>
            </li>
            <li>
              <a href={`mailto:${companyProfile.email}`}>{companyProfile.email}</a>
            </li>
            <li>{companyProfile.location}</li>
          </ul>
        </div>
      </div>

      <p className="footerCopy">
        &copy; 2026 {companyProfile.brandName}. {companyProfile.positioning}
      </p>
    </footer>
  );
}
