"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { Icon } from "./Icon";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href) || pathname.startsWith(href.replace(/s\/$/, "/"));

  return (
    <>
      <div className="topbar">
        <div className="container">
          <div className="topbar__group">
            <a className="topbar__item" href={site.mapsUrl} target="_blank" rel="noopener">
              <Icon name="pin" /> Navsari, Gujarat, India
            </a>
            <span className="topbar__item topbar__hide-sm">
              <Icon name="globe" /> Manufacturer &amp; exporter · shipping worldwide
            </span>
          </div>
          <div className="topbar__group">
            <a className="topbar__item topbar__hide-sm" href={site.amazonStore} target="_blank" rel="noopener sponsored">
              <Icon name="cart" /> Shop on Amazon
            </a>
            <a className="topbar__item" href={`tel:${site.phones[0].tel}`}>
              <Icon name="phone" /> {site.phones[0].display}
            </a>
            <a className="topbar__item topbar__hide-sm" href={`mailto:${site.email}`}>
              <Icon name="mail" /> {site.email}
            </a>
          </div>
        </div>
      </div>

      <header className="header">
        <div className="container">
          <Link href="/" className="brand" aria-label={`${site.name} – home`}>
            <Image src={site.logo} alt="Rudra Diamond Tools logo" width={88} height={52} priority />
            <span className="brand__text">
              <span className="brand__name">{site.name}</span>
              <span className="brand__sub">by {site.legalName}</span>
            </span>
          </Link>

          <div className="header__actions">
            <ThemeToggle />
            <button
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="primary-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <Icon name={open ? "close" : "menu"} />
            </button>
          </div>

          <nav id="primary-nav" className="nav" aria-label="Primary" data-open={open}>
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav__link"
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/contact-us/#enquiry" className="btn btn--accent nav__cta">
              Request a Quote
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
