import ActionLink from "../components/ActionLink";
import PageIntro from "../components/PageIntro";
import { sponsorTiers } from "../content/site";

export default function Sponsors() {
  return (
    <>
      <PageIntro
        title="Partnership makes opportunity possible"
        summary="JEC Ontario welcomes organizations interested in supporting access to business, finance, and economic education."
        className="page-intro--sponsors"
      />

      <section className="sponsor-section page-wrap">
        <div className="sponsor-section__intro">
          <h2>Partnership levels</h2>
          <p>Talk with the JEC Ontario team about a partnership at the level that fits your organization.</p>
        </div>
        <ol className="sponsor-tier-list">
          {sponsorTiers.map((tier, index) => (
            <li className={`sponsor-tier sponsor-tier--${tier.toLowerCase()}`} key={tier}>
              <span className="sponsor-tier__order" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3 data-label={tier}>{tier}</h3>
              <ActionLink to={`/contact?topic=sponsorship&tier=${encodeURIComponent(tier)}`}>Ask about {tier}</ActionLink>
            </li>
          ))}
        </ol>
      </section>

      <section className="sponsor-contact page-wrap">
        <div><h2>Interested in supporting JEC Ontario?</h2><p>Start a sponsorship inquiry and share what you would like to discuss.</p></div>
        <ActionLink to="/contact?topic=sponsorship">Discuss a partnership</ActionLink>
      </section>
    </>
  );
}
