import { useState, type FormEvent } from "react";

const GARY_EMAIL = "garyvisionary@gmail.com";
const FORM_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = "a011619a-d175-4a94-9b70-d4d88490e5c9";
const SUBMIT_TIMEOUT_MS = 15_000;

type Errors = {
  restaurant?: string;
  contact?: string;
};

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

function mockupMailto(restaurant: string, contact: string) {
  const subject = `New Free Restaurant Mockup Request — ${restaurant}`;
  const body = `Restaurant: ${restaurant}\nContact: ${contact}`;
  return `mailto:${GARY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function submissionSucceeded(payload: unknown) {
  if (!payload || typeof payload !== "object") return false;
  return (payload as { success?: unknown }).success === true;
}

export function ContactForm() {
  const [restaurant, setRestaurant] = useState("");
  const [contact, setContact] = useState("");
  const [honey, setHoney] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;

    const next: Errors = {};
    const name = restaurant.trim();
    const reach = contact.trim();

    if (name.length < 2) {
      next.restaurant = "Enter the restaurant name.";
    }
    if (!reach) {
      next.contact = "Enter an email or phone number.";
    } else if (!isEmail(reach) && !isPhone(reach)) {
      next.contact = "Use a valid email or a phone number with at least 10 digits.";
    }

    setErrors(next);
    setFailed(false);
    if (Object.keys(next).length > 0) return;

    if (honey.trim()) {
      setSent(true);
      return;
    }

    setSending(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: "New Free Restaurant Mockup Request — " + name,
          from_name: "garyvisionary.com",
          botcheck: honey,
          restaurant: name,
          contact: reach,
        }),
      });
      const payload: unknown = await response.json().catch(() => null);
      if (!response.ok || !submissionSucceeded(payload)) {
        setFailed(true);
        return;
      }
      setSent(true);
    } catch {
      setFailed(true);
    } finally {
      window.clearTimeout(timeoutId);
      setSending(false);
    }
  };

  const mailto = mockupMailto(restaurant.trim(), contact.trim());

  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="contact-banner">
          {sent ? (
            <div className="contact-success" role="status">
              <p className="success-kicker">Request received</p>
              <h2>Thanks, {restaurant.trim()}.</h2>
              <p>
                Gary will prepare a free concept preview and follow up at {contact.trim()} within 48
                hours. No payment is due unless you love the direction.
              </p>
              <button
                className="btn btn-ghost-light"
                type="button"
                onClick={() => {
                  setSent(false);
                  setFailed(false);
                  setRestaurant("");
                  setContact("");
                  setHoney("");
                  setErrors({});
                }}
              >
                Send another request
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <p className="contact-prompt">Want to see your restaurant redesigned?</p>
              <div className="field">
                <label className="sr-only" htmlFor="restaurant-name">
                  Restaurant Name
                </label>
                <input
                  id="restaurant-name"
                  name="restaurant"
                  placeholder="Restaurant Name"
                  autoComplete="organization"
                  value={restaurant}
                  onChange={(event) => setRestaurant(event.target.value)}
                  aria-invalid={Boolean(errors.restaurant)}
                  aria-describedby={errors.restaurant ? "restaurant-error" : undefined}
                  disabled={sending}
                />
                {errors.restaurant && (
                  <span className="field-error" id="restaurant-error">
                    {errors.restaurant}
                  </span>
                )}
              </div>
              <div className="field">
                <label className="sr-only" htmlFor="contact-reach">
                  Email or Phone
                </label>
                <input
                  id="contact-reach"
                  name="contact"
                  placeholder="Email or Phone"
                  autoComplete="email"
                  value={contact}
                  onChange={(event) => setContact(event.target.value)}
                  aria-invalid={Boolean(errors.contact)}
                  aria-describedby={errors.contact ? "contact-error" : undefined}
                  disabled={sending}
                />
                {errors.contact && (
                  <span className="field-error" id="contact-error">
                    {errors.contact}
                  </span>
                )}
              </div>
              <input
                className="contact-honey"
                type="text"
                name="botcheck"
                value={honey}
                onChange={(event) => setHoney(event.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <button className="btn btn-accent" type="submit" disabled={sending}>
                {sending ? "Sending..." : "Send My Free Mockup"}
              </button>
              {failed && (
                <p className="contact-fallback" role="alert">
                  The request could not be sent from this browser. Email Gary directly at{" "}
                  <a href={mailto}>{GARY_EMAIL}</a> with your restaurant name and contact info, and
                  the message will already be filled in.
                </p>
              )}
            </form>
          )}
          <p className="contact-direct">
            Or email directly: <a href={`mailto:${GARY_EMAIL}`}>{GARY_EMAIL}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
