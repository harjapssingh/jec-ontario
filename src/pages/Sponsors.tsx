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
          <h2>Our sponsorship tiers</h2>
          <p>The supplied reference lists these four tiers. Confirmed sponsor names and package details were not included.</p>
        </div>
        <ol className="sponsor-tier-list">
          {sponsorTiers.map((tier, index) => (
            <li className={`sponsor-tier sponsor-tier--${tier.toLowerCase()}`} key={tier}>
              <span className="sponsor-tier__order" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{tier}</h3>
              <span className="sponsor-tier__label">Partnership tier</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="sponsor-contact page-wrap">
        <div><h2>Interested in supporting JEC Ontario?</h2><p>Start a sponsorship inquiry and share what you would like to discuss.</p></div>
        <ActionLink to="/contact">Go to contact</ActionLink>
      </section>
    </>
  );
}
