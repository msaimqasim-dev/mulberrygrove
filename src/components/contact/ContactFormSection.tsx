import { useId, useRef, useState, type FormEvent } from "react";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { content } from "@/data/content";
import { cn } from "@/utils/cn";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// No approved submission endpoint is configured. Keep client-side preview
// validation available, but disable the action in production builds.
const EMAIL_SIGNUP_INTEGRATED = false;

interface FieldErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
}

/**
 * CONTACT 03 — GET CONNECTED
 * Community-update signup form using exactly the four client-approved fields.
 * The preview validates fields locally while signup is disabled.
 */
export function ContactFormSection() {
  const { connect } = content.contactPage;
  const uid = useId();
  const [values, setValues] = useState({ firstName: "", lastName: "", email: "", comments: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const fieldRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const ids = {
    firstName: `${uid}-first-name`,
    lastName: `${uid}-last-name`,
    email: `${uid}-email`,
    comments: `${uid}-comments`,
  };

  const validate = (next = values): FieldErrors => {
    const nextErrors: FieldErrors = {};
    if (!next.firstName.trim()) nextErrors.firstName = connect.errors.firstName;
    if (!next.lastName.trim()) nextErrors.lastName = connect.errors.lastName;
    if (!next.email.trim()) nextErrors.email = connect.errors.emailEmpty;
    else if (!EMAIL_PATTERN.test(next.email.trim())) nextErrors.email = connect.errors.emailInvalid;
    return nextErrors;
  };

  const blurField = (field: keyof FieldErrors) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate());
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    setTouched({ firstName: true, lastName: true, email: true });
    const firstInvalid = (Object.keys(nextErrors) as (keyof FieldErrors)[])[0];
    if (firstInvalid) {
      fieldRefs.current[firstInvalid]?.focus();
      return;
    }
    // Preview validation only; do not send data or pretend submission succeeded.
  };

  const errorFor = (field: keyof FieldErrors) => (touched[field] ? errors[field] : undefined);

  const inputClass = (field: keyof FieldErrors) =>
    cn("contact-form__input", errorFor(field) && "contact-form__input--error");

  return (
    <section className="contact-section bg-paper" aria-labelledby="contact-connect-heading">
      <Container>
        <div className="contact-connect-grid">
          <div>
            <SectionHeading id="contact-connect-heading" className="text-navy">
              {connect.heading}
            </SectionHeading>
            <AnimatedReveal delay={0.15} className="mt-6">
              <p className="lead max-w-[26rem] text-ink">{connect.subheading}</p>
            </AnimatedReveal>
            <AnimatedReveal delay={0.25} className="mt-5">
              <p className="text-sm text-ink/65">{connect.requiredNote}</p>
            </AnimatedReveal>
          </div>

          <AnimatedReveal delay={0.2} className="contact-connect-form">
            <form noValidate onSubmit={handleSubmit}>
              <div className="contact-form__names">
                <div className="contact-form__field">
                  <label className="contact-form__label" htmlFor={ids.firstName}>
                    {connect.firstNameLabel}
                    <span aria-hidden="true" className="contact-form__required">
                      *
                    </span>
                  </label>
                  <input
                    ref={(el) => {
                      fieldRefs.current.firstName = el;
                    }}
                    id={ids.firstName}
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errorFor("firstName"))}
                    aria-describedby={errorFor("firstName") ? `${ids.firstName}-error` : undefined}
                    className={inputClass("firstName")}
                    value={values.firstName}
                    onChange={(event) => {
                      setValues((prev) => ({ ...prev, firstName: event.target.value }));
                      if (touched.firstName) setErrors(validate({ ...values, firstName: event.target.value }));
                    }}
                    onBlur={() => blurField("firstName")}
                  />
                  {errorFor("firstName") && (
                    <p id={`${ids.firstName}-error`} role="alert" className="contact-form__error">
                      {errorFor("firstName")}
                    </p>
                  )}
                </div>

                <div className="contact-form__field">
                  <label className="contact-form__label" htmlFor={ids.lastName}>
                    {connect.lastNameLabel}
                    <span aria-hidden="true" className="contact-form__required">
                      *
                    </span>
                  </label>
                  <input
                    ref={(el) => {
                      fieldRefs.current.lastName = el;
                    }}
                    id={ids.lastName}
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errorFor("lastName"))}
                    aria-describedby={errorFor("lastName") ? `${ids.lastName}-error` : undefined}
                    className={inputClass("lastName")}
                    value={values.lastName}
                    onChange={(event) => {
                      setValues((prev) => ({ ...prev, lastName: event.target.value }));
                      if (touched.lastName) setErrors(validate({ ...values, lastName: event.target.value }));
                    }}
                    onBlur={() => blurField("lastName")}
                  />
                  {errorFor("lastName") && (
                    <p id={`${ids.lastName}-error`} role="alert" className="contact-form__error">
                      {errorFor("lastName")}
                    </p>
                  )}
                </div>
              </div>

              <div className="contact-form__field">
                <label className="contact-form__label" htmlFor={ids.email}>
                  {connect.emailLabel}
                  <span aria-hidden="true" className="contact-form__required">
                    *
                  </span>
                </label>
                <input
                  ref={(el) => {
                    fieldRefs.current.email = el;
                  }}
                  id={ids.email}
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errorFor("email"))}
                  aria-describedby={errorFor("email") ? `${ids.email}-error` : undefined}
                  className={inputClass("email")}
                  value={values.email}
                  onChange={(event) => {
                    setValues((prev) => ({ ...prev, email: event.target.value }));
                    if (touched.email) setErrors(validate({ ...values, email: event.target.value }));
                  }}
                  onBlur={() => blurField("email")}
                />
                {errorFor("email") && (
                  <p id={`${ids.email}-error`} role="alert" className="contact-form__error">
                    {errorFor("email")}
                  </p>
                )}
              </div>

              <div className="contact-form__field">
                <label className="contact-form__label" htmlFor={ids.comments}>
                  {connect.commentsLabel}{" "}
                  <span className="contact-form__optional">({connect.commentsOptional})</span>
                </label>
                <textarea
                  id={ids.comments}
                  name="comments"
                  rows={5}
                  autoComplete="off"
                  className="contact-form__input contact-form__textarea"
                  value={values.comments}
                  onChange={(event) => setValues((prev) => ({ ...prev, comments: event.target.value }))}
                />
              </div>

              <button type="submit" className="btn btn--navy contact-form__submit" disabled={!EMAIL_SIGNUP_INTEGRATED}>
                {connect.submitLabel}
              </button>

            </form>
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  );
}
