import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { diamondHubs, exportCountries, exportSteps, globalReasons } from "@/data/company";
import { site } from "@/lib/site";
import { Icon } from "./Icon";

/** Stagger helper for [data-reveal] children. */
export const delay = (i: number, step = 80) => ({ "--d": `${i * step}ms` }) as CSSProperties;

/* ------------------------------------------------------------------ */
/* Infinite marquee                                                     */
/* ------------------------------------------------------------------ */
export function Marquee({ items, className = "" }: { items: readonly string[]; className?: string }) {
  const row = (hidden: boolean) => (
    <ul className="marquee__row" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t}>
          {t}
          <span className="marquee__gem" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`marquee ${className}`}>
      <div className="marquee__track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Why global buyers choose Rudra (bento grid)                          */
/* ------------------------------------------------------------------ */
export function WhyGlobal({ headingId = "why-global" }: { headingId?: string }) {
  return (
    <section className="section section--ink" aria-labelledby={headingId}>
      <div className="glow glow--a" aria-hidden="true" />
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <div className="eyebrow">For importers, wholesalers &amp; brands</div>
          <h2 id={headingId}>
            Why global buyers source from <span className="grad-text">Rudra</span>
          </h2>
          <p>
            An Indian manufacturer with three decades in the diamond tools trade — set up to supply overseas
            buyers reliably, transparently and at factory prices.
          </p>
        </div>
        <div className="bento">
          {globalReasons.map((r, i) => (
            <article className={`bento__item${[0, 3, 4].includes(i) ? " bento__item--wide" : ""}`} key={r.title} data-reveal data-spot style={delay(i)}>
              <div className="bento__icon">
                <Icon name={r.icon} />
              </div>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Export process timeline (scroll-filled line)                         */
/* ------------------------------------------------------------------ */
export function ExportProcess({ headingId = "process-title" }: { headingId?: string }) {
  return (
    <section className="section" aria-labelledby={headingId}>
      <div className="container process">
        <div className="process__aside">
          <div data-reveal>
            <div className="eyebrow">How ordering works</div>
            <h2 id={headingId}>From enquiry to your door in six clear steps</h2>
            <p className="muted">
              Ordering from another country should feel simple. Here is exactly what happens after you contact us — no
              surprises, and a real person on the other end at every step.
            </p>
            <div className="btn-row">
              <Link href="/contact-us/#enquiry" className="btn btn--accent">
                Start your enquiry <Icon name="arrow" width={18} height={18} />
              </Link>
            </div>
          </div>
        </div>
        <ol className="process__list" data-track>
          {exportSteps.map((s, i) => (
            <li className="process__step" key={s.title} data-reveal="left">
              <span className="process__num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Verifiable credentials                                               */
/* ------------------------------------------------------------------ */
export function Credentials({ headingId = "cred-title", children }: { headingId?: string; children?: ReactNode }) {
  const rows: [string, ReactNode][] = [
    ["Legal entity", site.legalName],
    ["Brand", `${site.brand}® Diamond Tools`],
    ["Established", `${site.foundingYear}, Navsari, Gujarat, India`],
    ["GSTIN", <code key="g">{site.gstin}</code>],
    ["Import Export Code (IEC)", <code key="i">{site.iec}</code>],
    ["MSME Udyam Registration", <code key="u">{site.udyam}</code>],
    ["Export council", "Member, EEPC India"],
    ["Business type", "Manufacturer, exporter & supplier"],
    ["Languages", "English, Hindi, Gujarati"],
  ];
  return (
    <section className="section section--soft" aria-labelledby={headingId}>
      <div className="container split split--top">
        <div data-reveal="right">
          <div className="eyebrow">Government registered · EEPC member</div>
          <h2 id={headingId}>A real, registered manufacturer you can check</h2>
          <p>
            Trust matters when you buy from overseas. Our company registrations are public and verifiable — you can check
            our GSTIN on the Indian GST portal, our IEC with the Directorate General of Foreign Trade (DGFT) and our
            MSME Udyam registration on the Government of India Udyam portal.
          </p>
          <ul className="badge-row" aria-label="Registrations and memberships">
            <li>
              <strong>MSME</strong>
              <span>Udyam registered</span>
            </li>
            <li>
              <strong>EEPC</strong>
              <span>India member</span>
            </li>
            <li>
              <strong>IEC</strong>
              <span>Licensed exporter</span>
            </li>
            <li>
              <strong>GST</strong>
              <span>Registered</span>
            </li>
          </ul>
          <ul className="checklist">
            <li>Own manufacturing workshop in Maroli, Navsari</li>
            <li>Products sold under our registered Rudra brand</li>
            <li>Also available to retail buyers through our Amazon store</li>
          </ul>
          {children}
        </div>
        <div className="cred-card" data-reveal="zoom" data-spot>
          <div className="cred-card__head">
            <span className="cred-card__seal" aria-hidden="true">
              <Icon name="quality" />
            </span>
            <div>
              <strong>Company profile</strong>
              <span>Vishwa Engineering · India</span>
            </div>
          </div>
          <dl>
            {rows.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <a className="btn btn--primary btn--block" href={site.brochure} target="_blank" rel="noopener">
            <Icon name="download" width={18} height={18} /> Download company brochure (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Worldwide shipping band with animated globe                          */
/* ------------------------------------------------------------------ */
export function GlobalReach({ headingId = "reach-title" }: { headingId?: string }) {
  return (
    <section className="section section--ink reach" aria-labelledby={headingId}>
      <div className="glow glow--b" aria-hidden="true" />
      <div className="container split">
        <div data-reveal="right">
          <div className="eyebrow">Worldwide delivery</div>
          <h2 id={headingId}>
            Made in Gujarat, <span className="grad-text">shipped worldwide</span>
          </h2>
          <ExportedTo />
          <p>
            Navsari sits beside Surat, the world&apos;s largest diamond-cutting centre. We build our tools for that same
            demanding trade — and quote delivery to any destination, including the major diamond hubs:
          </p>
          <ul className="hub-list">
            {diamondHubs.map((h, i) => (
              <li key={h} data-reveal="zoom" style={delay(i, 60)}>
                <Icon name="pin" width={14} height={14} /> {h}
              </li>
            ))}
          </ul>
          <div className="btn-row">
            <Link href="/export/" className="btn btn--light">
              Information for global buyers <Icon name="arrow" width={18} height={18} />
            </Link>
          </div>
        </div>
        <div className="reach__visual" data-reveal="zoom">
          <GlobeGraphic />
        </div>
      </div>
    </section>
  );
}

/** "Already exporting to" proof row with flags. */
export function ExportedTo({ light = false }: { light?: boolean }) {
  return (
    <div className={`exported${light ? " exported--light" : ""}`}>
      <span className="exported__label">
        <Icon name="truck" width={16} height={16} /> Already exporting to
      </span>
      <ul>
        {exportCountries.map((c, i) => (
          <li key={c.code} data-reveal="zoom" style={delay(i, 120)}>
            <span className="exported__flag" aria-hidden="true">
              {c.flag}
            </span>
            {c.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function GlobeGraphic() {
  // Destination points (approximate positions on the stylised globe face)
  const pts = [
    [120, 150],
    [150, 120],
    [300, 130],
    [330, 190],
    [110, 250],
    [290, 280],
  ];
  const origin = [238, 205];
  return (
    <svg className="globe" viewBox="0 0 440 440" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="gl-fill" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#3a46b8" />
          <stop offset="1" stopColor="#0d1240" />
        </radialGradient>
        <linearGradient id="gl-arc" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ff4fb0" />
          <stop offset="1" stopColor="#8fa0ff" />
        </linearGradient>
      </defs>
      <circle cx="220" cy="220" r="200" fill="url(#gl-fill)" />
      <g className="globe__grid" fill="none" stroke="#8fa0ff" strokeOpacity=".22">
        {[200, 150, 95, 40].map((rx) => (
          <ellipse key={rx} cx="220" cy="220" rx={rx} ry="200" />
        ))}
        {[-140, -70, 0, 70, 140].map((dy) => (
          <ellipse key={dy} cx="220" cy={220 + dy} rx={Math.sqrt(200 * 200 - dy * dy)} ry="16" />
        ))}
      </g>
      <g className="globe__spin" fill="none" stroke="#c7cdff" strokeOpacity=".35">
        <ellipse cx="220" cy="220" rx="120" ry="200" />
      </g>
      <g fill="none" stroke="url(#gl-arc)" strokeWidth="2" strokeLinecap="round">
        {pts.map(([x, y], i) => {
          const mx = (origin[0] + x) / 2;
          const my = Math.min(origin[1], y) - 70;
          return <path key={i} className="globe__arc" style={delay(i, 400)} d={`M${origin[0]} ${origin[1]} Q${mx} ${my} ${x} ${y}`} />;
        })}
      </g>
      {pts.map(([x, y], i) => (
        <circle key={i} className="globe__dot" style={delay(i, 400)} cx={x} cy={y} r="5" fill="#ff4fb0" />
      ))}
      <circle cx={origin[0]} cy={origin[1]} r="8" fill="#fff" />
      <circle className="globe__pulse" cx={origin[0]} cy={origin[1]} r="8" fill="none" stroke="#fff" strokeWidth="2" />
      <circle cx="220" cy="220" r="214" fill="none" stroke="#8fa0ff" strokeOpacity=".25" strokeDasharray="2 8" className="globe__orbit" />
    </svg>
  );
}
