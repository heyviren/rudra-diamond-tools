import Image from "next/image";
import Link from "next/link";
import { legalDocs } from "@/data/legal";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { formatAddress, nav, site } from "@/lib/site";
import { FacebookIcon, Icon, InstagramIcon } from "./Icon";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Link href="/" className="footer__logo" aria-label={`${site.name} – home`}>
              <Image src={site.logo} alt="Rudra Diamond Tools logo" width={94} height={56} />
            </Link>
            <p>
              {site.legalName} — manufacturer, exporter and supplier of high-quality diamond sieves and essential diamond
              tools since {site.foundingYear}.
            </p>
            <a className="btn btn--accent" href={site.brochure} target="_blank" rel="noopener">
              <Icon name="download" width={18} height={18} /> Download Brochure
            </a>
            <div className="social">
              <a href={site.social.facebook} target="_blank" rel="noopener" aria-label="Vishwa Engineering on Facebook">
                <FacebookIcon />
              </a>
              <a href={site.social.instagram} target="_blank" rel="noopener" aria-label="Rudra Diamond Tools on Instagram" title="Instagram: @_rudra_diamond_tools">
                <InstagramIcon />
              </a>
              <a href={site.amazonStore} target="_blank" rel="noopener sponsored" aria-label="Rudra store on Amazon">
                <Icon name="cart" />
              </a>
            </div>
          </div>

          <nav aria-label="Footer – site pages">
            <h2>Company</h2>
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/site-map/">Site Map</Link>
              </li>
            </ul>
            <h2 style={{ marginTop: "2rem" }}>Services</h2>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/service/${s.slug}/`}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer – products">
            <h2>Products</h2>
            <ul>
              {products.map((p) => (
                <li key={p.slug}>
                  <Link href={`/product/${p.slug}/`}>{p.shortName}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2>Contact Us</h2>
            <ul>
              <li>
                <address>
                  <strong style={{ color: "#fff" }}>Workshop:</strong> {formatAddress(site.workshop)}
                </address>
              </li>
              <li>
                <address>
                  <strong style={{ color: "#fff" }}>Office:</strong> {formatAddress(site.office)}
                </address>
              </li>
              {site.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`}>{p.display}</a>
                </li>
              ))}
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>GSTIN: {site.gstin}</li>
              <li>IEC: {site.iec}</li>
              <li>MSME Udyam: {site.udyam}</li>
              <li>Member, EEPC India</li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {year} {site.legalName}. All rights reserved. Rudra® is a brand of {site.legalName}.
          </span>
          <nav className="footer__legal" aria-label="Footer – legal">
            {legalDocs.map((d) => (
              <Link key={d.path} href={d.path}>
                {d.title}
              </Link>
            ))}
          </nav>
          <span>Diamond Tools Manufacturer in Navsari, Gujarat, India</span>
          <span>
            Developed by{" "}
            <a href="https://theothermatter.com" target="_blank" rel="noopener">
              Other Matter
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
