import { useRef, useState } from "react";
import Link from "@/components/common/Link";
import { Tap } from "@/components/motion/playful";
import { site } from "@/data/site";
import { validateContact } from "@/utils/validation";
import { enquiryReasons } from "./enquiryReasons";

function Field({ id, label, error, children }) {
  return (
    <div className="fs-field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && (
        <p className="fs-field__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

// The Figma error copy for the page's enquiry form.
function friendly(found, values) {
  const out = { ...found };
  if (out.name) out.name = "Enter your name.";
  if (out.email) out.email = values.email.trim() ? "Enter a complete email address, such as name@school.org." : "Enter your email address.";
  return out;
}

/**
 * Enquiry form shared by /schools and /contact (Figma "Contact form"). A real endpoint is used only when
 * VITE_FORM_ENDPOINT is set; otherwise it validates and opens the visitor's email app, and never claims a message was sent.
 */
export function EnquiryForm({ heading = "Start a conversation", type = "contact" }) {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
  const formRef = useRef(null);
  const submitting = useRef(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ kind: "idle" });

  async function onSubmit(e) {
    e.preventDefault();
    if (submitting.current) return;
    const data = new FormData(e.currentTarget);
    if (data.get("website")) return; // honeypot
    const values = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      organization: String(data.get("organization") ?? ""),
      reason: String(data.get("reason") ?? ""),
      message: String(data.get("message") ?? ""),
    };
    const found = friendly(validateContact(values), values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      formRef.current?.querySelector(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    const subject = `${type === "school" ? "School enquiry" : "Enquiry"}${values.reason ? `: ${values.reason}` : ""} from ${values.name}`;
    if (!endpoint) {
      const body = [
        values.message,
        "",
        `Name: ${values.name}`,
        `Email: ${values.email}`,
        values.organization && `Organisation: ${values.organization}`,
        values.reason && `Reason: ${values.reason}`,
      ]
        .filter(Boolean)
        .join("\n");
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus({ kind: "mailto" });
      return;
    }
    submitting.current = true;
    setStatus({ kind: "sending" });
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...values, subject, type }),
      });
      if (!res.ok) throw new Error(`Status ${res.status}`);
      setStatus({ kind: "success" });
      formRef.current?.reset();
    } catch {
      setStatus({ kind: "error", message: `We couldn’t send your enquiry. Please try again, or email ${site.email} directly.` });
    } finally {
      submitting.current = false;
    }
  }

  // Figma "Contact confirmation state": shown only after the endpoint answered 2xx.
  if (status.kind === "success") {
    return (
      <div className="hw-card fs-form fs-done" role="status">
        <span className="fs-done__mark" aria-hidden="true">
          ✓
        </span>
        <h3>Thank you for getting in touch.</h3>
        <p className="fs-form__note">Your enquiry has been received. Keep a copy of the contact details if you need to follow up.</p>
        <Tap>
          <Link href="/games" className="rd-btn rd-btn--outline hw-btn hw-btn--line">
            Back to Explore
          </Link>
        </Tap>
      </div>
    );
  }

  const sending = status.kind === "sending";
  const hasErrors = Object.keys(errors).length > 0;
  return (
    <form ref={formRef} className="hw-card fs-form" onSubmit={onSubmit} noValidate aria-describedby="fs-status">
      <h3>{heading}</h3>
      <p className="fs-form__note">
        {hasErrors ? "Please review the highlighted fields before continuing." : "For parents, teachers and school leaders. Please keep children’s personal details out of your message."}
      </p>
      <div className="fs-form__row">
        <Field id="fs-name" label="Name" error={errors.name}>
          <input id="fs-name" name="name" placeholder="Enter name" autoComplete="name" required aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? "fs-name-error" : undefined} />
        </Field>
        <Field id="fs-email" label="Email" error={errors.email}>
          <input id="fs-email" name="email" type="email" placeholder="Enter email" autoComplete="email" required aria-invalid={errors.email ? true : undefined} aria-describedby={errors.email ? "fs-email-error" : undefined} />
        </Field>
      </div>
      <Field id="fs-org" label="Organisation (optional)">
        <input id="fs-org" name="organization" placeholder="Enter organisation (optional)" autoComplete="organization" />
      </Field>
      <Field id="fs-reason" label="Reason for enquiry">
        <select id="fs-reason" name="reason" defaultValue="">
          <option value="" disabled>
            Choose a reason
          </option>
          {enquiryReasons.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </Field>
      <Field id="fs-message" label="Message" error={errors.message}>
        <textarea id="fs-message" name="message" rows={5} placeholder="Enter message" required aria-invalid={errors.message ? true : undefined} aria-describedby={errors.message ? "fs-message-error" : undefined} />
      </Field>
      <div className="honeypot" aria-hidden="true">
        <label>
          Leave this field empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <Tap>
        <button type="submit" className="rd-btn rd-btn--primary hw-btn fs-form__submit" disabled={sending} aria-disabled={sending}>
          {sending ? "Sending…" : "Send enquiry"} {!sending && <span aria-hidden="true">↗</span>}
        </button>
      </Tap>
      <div id="fs-status" role="status" aria-live="polite">
        {status.kind === "error" && (
          <p className="fs-status fs-status--error" role="alert">
            {status.message}
          </p>
        )}
        {status.kind === "mailto" && (
          <p className="fs-status">
            Your email app should have opened with your message ready to send. Nothing has been sent from this website yet. If nothing opened, write to{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
