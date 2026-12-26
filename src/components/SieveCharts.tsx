import { flatSieveSizes, largeSieveSizes, plateSets, sieveSizes, stonesPerCarat } from "@/data/sieveCharts";
import { site } from "@/lib/site";

/**
 * Reference charts from the printed Vishwa Engineering catalogue, rendered as real HTML tables
 * so search engines can read them ("diamond sieve size chart", "stones per carat", plate sizes).
 */
export function SieveCharts({ kind }: { kind: "round-sieve" | "flat-sieve" }) {
  return kind === "round-sieve" ? <RoundSieveCharts /> : <FlatSieveCharts />;
}

const note = (
  <p className="chart-note">
    Sizes as printed in the Vishwa Engineering catalogue. Contact us to confirm the plates you need, or{" "}
    <a href={site.brochure} target="_blank" rel="noopener">
      download the brochure (PDF)
    </a>
    .
  </p>
);

function RoundSieveCharts() {
  const cols = 4;
  const per = Math.ceil(sieveSizes.length / cols);
  const columns = Array.from({ length: cols }, (_, i) => sieveSizes.slice(i * per, (i + 1) * per));

  return (
    <section className="section" id="size-chart" aria-labelledby="size-chart-title">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">Reference chart</div>
          <h2 id="size-chart-title">Diamond sieve size chart (plate number to mm)</h2>
          <p>
            All {sieveSizes.length} plates from number 000000 to 20, with the smallest assorting set (1–5) that includes
            each plate. Set 5 includes every plate.
          </p>
        </div>

        <div className="chart-cols">
          {columns.map((col, i) => (
            <table className="chart-table" key={i}>
              <thead>
                <tr>
                  <th scope="col">Plate</th>
                  <th scope="col">mm</th>
                  <th scope="col">Set</th>
                </tr>
              </thead>
              <tbody>
                {col.map((r) => (
                  <tr key={r.plate}>
                    <td>{r.plate}</td>
                    <td>{r.mm}</td>
                    <td>{r.set}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
        </div>

        <h3 className="chart-sub">Larger plates (number 20.5 to 50)</h3>
        <ul className="chart-chips" aria-label="Larger sieve plates, plate number and size in mm">
          {largeSieveSizes.map((r) => (
            <li key={r.plate}>
              <b>{r.plate}</b> {r.mm} mm
            </li>
          ))}
        </ul>

        <div className="chart-duo">
          <div>
            <h3 className="chart-sub">Approximate stones per carat</h3>
            <table className="chart-table chart-table--wide">
              <thead>
                <tr>
                  <th scope="col">Plate</th>
                  <th scope="col">Stones per carat</th>
                  <th scope="col">Points</th>
                </tr>
              </thead>
              <tbody>
                {stonesPerCarat.map((r) => (
                  <tr key={r.plate}>
                    <td>{r.plate}</td>
                    <td>{r.perCarat}</td>
                    <td>{r.points || "–"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="chart-note">Approximate values for round stones; actual counts vary with cut and proportions.</p>
          </div>
          <div>
            <h3 className="chart-sub">Standard plate sets</h3>
            <table className="chart-table chart-table--wide">
              <thead>
                <tr>
                  <th scope="col">Set</th>
                  <th scope="col">Contents</th>
                </tr>
              </thead>
              <tbody>
                {plateSets
                  .filter((s) => !/flat/i.test(s.title))
                  .map((s) => (
                    <tr key={s.code}>
                      <td>
                        <b>{s.code}</b>
                      </td>
                      <td>{s.title}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
            <p className="chart-note">Big 6-inch and 8-inch sieves are available in all size chart numbers.</p>
          </div>
        </div>
        {note}
      </div>
    </section>
  );
}

function FlatSieveCharts() {
  const flatSets = plateSets.filter((s) => /flat/i.test(s.title));
  return (
    <section className="section" id="size-chart" aria-labelledby="size-chart-title">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">Reference chart</div>
          <h2 id="size-chart-title">Flat diamond sieve plate sizes</h2>
          <p>
            {flatSieveSizes.length} plate sizes from {flatSieveSizes[0]} mm to {flatSieveSizes.at(-1)} mm for sorting flat
            diamonds.
          </p>
        </div>
        <ul className="chart-chips" aria-label="Flat diamond sieve plate sizes in mm">
          {flatSieveSizes.map((mm) => (
            <li key={mm}>{mm} mm</li>
          ))}
        </ul>

        <h3 className="chart-sub">Flat sieve plate sets</h3>
        <table className="chart-table chart-table--wide chart-table--narrow">
          <thead>
            <tr>
              <th scope="col">Set</th>
              <th scope="col">Contents</th>
            </tr>
          </thead>
          <tbody>
            {flatSets.map((s) => (
              <tr key={s.code}>
                <td>
                  <b>{s.code}</b>
                </td>
                <td>{s.title}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {note}
      </div>
    </section>
  );
}
