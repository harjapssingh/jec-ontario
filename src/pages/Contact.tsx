import { FormEvent, useState } from "react";
import PageIntro from "../components/PageIntro";

type FormFields = { name: string; email: string; subject: string; message: string };
const emptyForm: FormFields = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [fields, setFields] = useState<FormFields>(emptyForm);
  const [status, setStatus] = useState("");
  const [copyFallback, setCopyFallback] = useState("");

  function updateField(field: keyof FormFields, value: string) {
    setFields((current) => ({ ...current, [field]: value }));
    if (status) setStatus("");
    if (copyFallback) setCopyFallback("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const inquiry = [
      `Name: ${fields.name}`,
      `Email: ${fields.email}`,
      `Subject: ${fields.subject}`,
      "",
      fields.message,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(inquiry);
      setStatus("Your inquiry has been copied. Add JEC Ontario’s email address in your mail app before sending; no contact address was supplied with the site materials.");
    } catch {
      setCopyFallback(inquiry);
      setStatus("Your inquiry could not be copied automatically. Select and copy the message below, then add JEC Ontario’s email address in your mail app; no contact address was supplied with the site materials.");
    }
  }

  return (
    <>
      <PageIntro
        title="Let’s start a conversation"
        summary="Interested in supporting JEC Ontario or learning more about its work? Prepare a message below."
        className="page-intro--contact"
      />

      <section className="contact-section page-wrap">
        <div className="contact-section__context">
          <h2>Get in touch</h2>
          <p>The supplied references do not include a JEC Ontario contact address or message service. This form prepares your inquiry for you to copy; it does not send or store it.</p>
          <div className="contact-context-note">
            <span className="contact-context-note__mark" aria-hidden="true">JEC</span>
            <p>For sponsorship inquiries, include your organization and what you would like to discuss.</p>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="contact-name">Your name</label>
            <input id="contact-name" name="name" autoComplete="name" required value={fields.name} onChange={(event) => updateField("name", event.target.value)} />
          </div>
          <div className="form-field">
            <label htmlFor="contact-email">Email address</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" spellCheck={false} required value={fields.email} onChange={(event) => updateField("email", event.target.value)} />
          </div>
          <div className="form-field">
            <label htmlFor="contact-subject">What is this about?</label>
            <select id="contact-subject" name="subject" autoComplete="off" required value={fields.subject} onChange={(event) => updateField("subject", event.target.value)}>
              <option value="" disabled>Choose a topic</option>
              <option value="Sponsorship inquiry">Sponsorship inquiry</option>
              <option value="General inquiry">General inquiry</option>
            </select>
          </div>
          <div className="form-field">
            <label htmlFor="contact-message">Your message</label>
            <textarea id="contact-message" name="message" autoComplete="off" rows={6} required value={fields.message} onChange={(event) => updateField("message", event.target.value)} />
          </div>
          <button className="button button--blue" type="submit">Copy inquiry</button>
          {status && <p className="form-status" role="status" aria-live="polite">{status}</p>}
          {copyFallback && (
            <div className="form-field form-field--fallback">
              <label htmlFor="contact-copy-fallback">Inquiry to copy</label>
              <textarea id="contact-copy-fallback" readOnly value={copyFallback} rows={8} />
            </div>
          )}
        </form>
      </section>
    </>
  );
}
