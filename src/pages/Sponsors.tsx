import { FormEvent, useState } from "react";
import ActionLink from "../components/ActionLink";
import PageIntro from "../components/PageIntro";
import { sponsorTiers } from "../content/site";

type SponsorshipFields = { company: string; email: string; tier: string; comments: string };
const contactEmail = "jecontario@jeccanada.org";
const prospectusPath = "/documents/jec-ontario-sponsorship-package.pdf";

export default function Sponsors() {
  const [fields, setFields] = useState<SponsorshipFields>({ company: "", email: "", tier: "", comments: "" });
  const [status, setStatus] = useState("");

  function updateField(field: keyof SponsorshipFields, value: string) {
    setFields((current) => ({ ...current, [field]: value }));
    if (status) setStatus("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = [
      `Company: ${fields.company}`,
      `Email: ${fields.email}`,
      `Requested tier: ${fields.tier}`,
      "",
      fields.comments.trim() ? `Additional comments:\n${fields.comments.trim()}` : "No additional comments.",
    ].join("\n");
    const subject = `Sponsorship interest - ${fields.company}`;
    window.location.assign(`mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
    setStatus(`Your email app should open with your sponsorship interest ready. If it doesn’t, email ${contactEmail} directly.`);
  }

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
              <ActionLink to="/sponsors#sponsorship-interest">Ask about {tier}</ActionLink>
            </li>
          ))}
        </ol>
      </section>

      <section className="contact-section page-wrap sponsor-interest" id="sponsorship-interest" aria-labelledby="sponsor-interest-heading">
        <div className="contact-section__context">
          <h2 id="sponsor-interest-heading">Sponsorship interest</h2>
          <p>Share a few details and JEC Ontario will follow up by email.</p>
          <a className="button button--blue sponsorship-prospectus-link" href={prospectusPath} target="_blank" rel="noopener noreferrer">
            Open sponsorship prospectus<span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </div>
        <form className="contact-form sponsorship-form" onSubmit={handleSubmit}>
          <p className="form-required-note">Fields marked <span aria-hidden="true">*</span> are required.</p>
          <div className="form-field">
            <label htmlFor="sponsor-company">Company name <span aria-hidden="true">*</span></label>
            <input id="sponsor-company" name="company" autoComplete="organization" required aria-required="true" value={fields.company} onChange={(event) => updateField("company", event.target.value)} />
          </div>
          <div className="form-field">
            <label htmlFor="sponsor-email">Email address <span aria-hidden="true">*</span></label>
            <input id="sponsor-email" name="email" type="email" autoComplete="email" spellCheck={false} required aria-required="true" value={fields.email} onChange={(event) => updateField("email", event.target.value)} />
          </div>
          <fieldset className="form-field form-field--radio" aria-required="true">
            <legend>Tier <span aria-hidden="true">*</span></legend>
            <div className="sponsorship-tier-options">
              {sponsorTiers.map((tier) => (
                <label className="sponsorship-tier-option" key={tier}>
                  <input type="radio" name="tier" value={tier} required checked={fields.tier === tier} onChange={(event) => updateField("tier", event.target.value)} />
                  <span>{tier}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="form-field">
            <label htmlFor="sponsor-comments">Additional questions, comments, or concerns</label>
            <textarea id="sponsor-comments" name="comments" autoComplete="off" rows={5} value={fields.comments} onChange={(event) => updateField("comments", event.target.value)} />
          </div>
          <button className="button button--blue" type="submit">Send</button>
          {status && <p className="form-status" role="status" aria-live="polite">{status}</p>}
        </form>
      </section>
    </>
  );
}
