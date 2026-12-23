import { FOOTER_COLUMNS } from "@/content/footer";
import { FooterAbout } from "./FooterAbout";
import { FooterColumn } from "./FooterColumn";
import { FooterCta } from "./FooterCta";
import { FooterLegal } from "./FooterLegal";
import { FooterOffice } from "./FooterOffice";
import { FooterShore } from "./FooterShore";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <FooterShore />
      <div className="wrap">
        <FooterCta />
        <div className="footer-grid">
          <FooterAbout />
          {FOOTER_COLUMNS.map((column, index) => (
            <FooterColumn key={column.title} {...column} delay={(index + 1) * 0.12} />
          ))}
          <FooterOffice />
        </div>
        <FooterLegal />
      </div>
    </footer>
  );
}
