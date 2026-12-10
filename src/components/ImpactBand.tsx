import { impact } from "../content/site";

export default function ImpactBand({ compact = false }: { compact?: boolean }) {
  return (
    <section className={`impact-band${compact ? " impact-band--compact" : ""}`} aria-label="JEC Ontario impact">
      <div className="page-wrap impact-band__inner">
        {impact.map((item) => (
          <div className="impact-stat" key={item.label}>
            <p className="impact-stat__value">{item.value}</p>
            <p className="impact-stat__label">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
