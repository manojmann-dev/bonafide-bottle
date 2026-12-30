import React, { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Helmet } from "react-helmet-async";
import AOS from "aos";
import "aos/dist/aos.css";
import "./career-style.css";

// Edit these suggestions here. They are not a list of current vacancies.
const DESIGNATIONS = [
  "General Manager",
  "Sales Executive",
  "Marketing Executive",
  "Production Manager",
];

const messages = {
  config: "Online applications are temporarily unavailable. Please try again later.",
  error: "We couldn't send your application. Your details are still here. Please try again.",
  success: "Thank you. Your application has been submitted.",
};

const description = "Apply directly to Bonafide Premium Glass Bottled Water. Choose a designation or tell us which role interests you.";

function Field({ label, id, as: Control = "input", wide, ...props }) {
  return (
    <div className={wide ? "bf-wide" : undefined}>
      <label htmlFor={id}>{label}{props.required && <span aria-hidden="true"> *</span>}</label>
      <Control id={id} {...props} />
    </div>
  );
}

export default function CareerPage() {
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const pending = useRef(false);
  const feedback = useRef(null);
  const busy = status === "sending";
  const manual = role === "Other";

  useEffect(() => {
    AOS.init({ once: true, duration: 600, offset: 20, easing: "ease-out-cubic" });
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    if (pending.current || status === "success") return;
    const form = event.currentTarget;
    for (const field of form.querySelectorAll("input, textarea")) {
      field.value = field.value.trim();
    }
    if (!form.reportValidity()) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    const missing = [
        !serviceId && "VITE_EMAILJS_SERVICE_ID",
        !templateId && "VITE_EMAILJS_CAREER_TEMPLATE_ID",
        !publicKey && "VITE_EMAILJS_PUBLIC_KEY",
    ].filter(Boolean);
    if (missing.length) {
        console.error("Careers missing settings:", missing.join(", "));
        setStatus("config");
        return;
    }

    pending.current = true;
    setStatus("sending");
    try {
      const result = await emailjs.sendForm(serviceId, templateId, form, { publicKey });
      if (result.status !== 200) throw new Error("Submission failed");
      form.reset();
      setRole("");
      setStatus("success");
      feedback.current?.focus();
    } catch (error) {
      console.error("EmailJS Status:", error?.status);
      console.error("EmailJS Error:", error?.text || error?.message);

      setStatus("error");
    } finally {
      pending.current = false;
    }
  }

  return (
    <>
      <Helmet>
        <title>Careers | Bonafide Premium Glass Bottled Water</title>
        <meta name="description" content={description} />
        <link rel="canonical" href="https://bonafidewater.com/career" />
        <meta property="og:title" content="Careers at Bonafide" />
        <meta property="og:description" content={description} />
        <meta property="og:url" content="https://bonafidewater.com/career" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
      </Helmet>
      <section className="bf-career" aria-labelledby="bf-title">
        <div className="bf-hero">
          <div data-aos="fade-up">
            <span>Bonafide Careers</span>
            <h1 id="bf-title">Join our team</h1>
            <p>Tell us about yourself and the role you have in mind.</p>
          </div>
        </div>
        <div className="bf-sheet" id="apply">
          <h2>Job application</h2>
          <p ref={feedback} tabIndex={-1} role="status" aria-live="polite" className={'bf-note bf-' + status}>
            {status === "success" ? messages.success : "Fields marked * are required."}
          </p>
          {status !== "success" && (
            <form onSubmit={handleSubmit} aria-busy={busy} aria-label="Job application">
              <fieldset disabled={busy}>
                <legend>Contact details</legend>
                <div className="bf-grid">
                  <Field label="Full name" id="bf-name" name="name" autoComplete="name" maxLength={100} required />
                  <Field label="Email address" id="bf-email" name="email" type="email" autoComplete="email" maxLength={254} required />
                  <Field label="Phone number" id="bf-phone" name="phone" type="tel" autoComplete="tel" pattern={String.raw`(?=(?:[^0-9]*[0-9]){7,15}[^0-9]*$)[0-9+\(\) .\-]+`} title="Enter 7 to 15 digits, including your country code if needed" maxLength={25} required />
                  <Field label="Current city" id="bf-city" name="city" autoComplete="address-level2" maxLength={100} required />
                  <Field wide as="textarea" label="Current address" id="bf-address" name="address" autoComplete="street-address" rows={2} maxLength={400} required />
                </div>
              </fieldset>
              <fieldset disabled={busy}>
                <legend>Role and experience</legend>
                <div className="bf-grid">
                  <Field as="select" label="Designation" id="bf-role" name={manual ? undefined : "jobtitle"}
                    value={role} onChange={e => setRole(e.target.value)} required>
                    <option value="" disabled>Select a designation</option>
                    {DESIGNATIONS.map(title => <option key={title} value={title}>{title}</option>)}
                    <option value="Other">Other — enter manually</option>
                  </Field>
                  {manual && <Field label="Your preferred job title" id="bf-custom" name="jobtitle" maxLength={100} />}
                  <Field as="select" label="Work experience" id="bf-exp" name="experience" defaultValue="" required>
                    <option value="" disabled>Select experience</option>
                    <option>Fresher</option>
                    <option>Less than 1 year</option>
                    <option>1 to under 3 years</option>
                    <option>3 to under 5 years</option>
                    <option>5 to under 10 years</option>
                    <option>10+ years</option>
                  </Field>
                  <Field wide label="Portfolio or LinkedIn URL" id="bf-link" name="portfoliourl" type="url" pattern="https?://.+" placeholder="https://" maxLength={500} />
                  <Field wide as="textarea" label="Additional information" id="bf-message" name="message" rows={4} maxLength={3000} placeholder="What skills or experience would you bring to this role?" />
                </div>
              </fieldset>
              {(status === "config" || status === "error") && <p role="alert" className="bf-error">{messages[status]}</p>}
              <button type="submit" disabled={busy}>
                {busy ? "Sending…" : "Submit application"} <span aria-hidden="true">→</span>
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
