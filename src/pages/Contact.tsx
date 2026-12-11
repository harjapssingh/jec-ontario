import { FormEvent, useState } from "react";
import PageIntro from "../components/PageIntro";

type FormFields = { name: string; email: string; message: string };
const contactEmail = "jecontario@jeccanada.org";

export default function Contact() {
  const [fields, setFields] = useState<FormFields>({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  function updateField(field: keyof FormFields, value: string) {
    setFields((current) => ({ ...current, [field]: value }));
    if (status) setStatus("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = [`Name: ${fields.name}`, `Email: ${fields.email}`, "", fields.message].join("\n");
    const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent("JEC Ontario website inquiry")}&body=${encodeURIComponent(body)}`;
    window.location.assign(mailto);
    setStatus(`Your email app should open with the message ready. If it doesn’t, email ${contactEmail} directly.`);
  }

  return (
    <>
      <PageIntro
        title="Let’s start a conversation"
        summary="Have a question about JEC Ontario? Send the team a message."
        className="page-intro--contact"
      />

      <section className="contact-section page-wrap">
        <div className="contact-section__context">
          <h2>Get in touch</h2>
          <p>Reach JEC Ontario at <a className="inline-link" href={`mailto:${contactEmail}`}>{contactEmail}</a>. The form opens your email app with your message ready to send.</p>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <p className="form-required-note">Fields marked <span aria-hidden="true">*</span> are required.</p>
          <div className="form-field">
            <label htmlFor="contact-name">Your name <span aria-hidden="true">*</span></label>
            <input id="contact-name" name="name" autoComplete="name" required aria-required="true" value={fields.name} onChange={(event) => updateField("name", event.target.value)} />
          </div>
          <div className="form-field">
            <label htmlFor="contact-email">Email address <span aria-hidden="true">*</span></label>
            <input id="contact-email" name="email" type="email" autoComplete="email" spellCheck={false} required aria-required="true" value={fields.email} onChange={(event) => updateField("email", event.target.value)} />
          </div>
          <div className="form-field">
            <label htmlFor="contact-message">Your message <span aria-hidden="true">*</span></label>
            <textarea id="contact-message" name="message" autoComplete="off" rows={6} required aria-required="true" value={fields.message} onChange={(event) => updateField("message", event.target.value)} />
          </div>
          <button className="button button--blue" type="submit">Send</button>
          {status && <p className="form-status" role="status" aria-live="polite">{status}</p>}
        </form>
      </section>
    </>
  );
}
