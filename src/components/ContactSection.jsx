import { useMemo, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Reveal from "./Reveal";
import useUiStore from "../store/useUiStore";
import { translations } from "../data/translations";

function ContactSection() {
  const lang = useUiStore((s) => s.lang);
  const t = translations[lang]?.contact || translations.en.contact;
  const [submitted, setSubmitted] = useState(false);

  const contactSchema = useMemo(
    () =>
      Yup.object({
        name: Yup.string()
          .min(2, t.validation.nameMin)
          .required(t.validation.nameRequired),
        email: Yup.string()
          .email(t.validation.emailInvalid)
          .required(t.validation.emailRequired),
        message: Yup.string()
          .min(10, t.validation.messageMin)
          .required(t.validation.messageRequired),
      }),
    [t]
  );

  return (
    <section
      id="contact"
      className="py-[var(--spacing-section-y)] px-[var(--spacing-section-x)] border-t border-border-subtle"
    >
      <div className="max-w-3xl mx-auto space-y-8">
        <Reveal className="space-y-2">
          <p className="text-subtitle font-semibold tracking-widest text-accent uppercase">
            {t.eyebrow}
          </p>
          <h2 className="text-section-title font-bold text-text-primary">
            {t.title}
          </h2>
          <p className="text-body text-text-muted">{t.subtitle}</p>
        </Reveal>

        <Reveal delay={100}>
          <Formik
            initialValues={{ name: "", email: "", message: "" }}
            validationSchema={contactSchema}
            onSubmit={(_, { resetForm }) => {
              resetForm();
              setSubmitted(true);
            }}
          >
            {({ isSubmitting }) => (
              <Form className="surface-card p-6 sm:p-8 rounded-card border border-border-subtle space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-nav text-text-muted">
                      {t.nameLabel}
                    </label>
                    <Field
                      name="name"
                      className="w-full px-4 py-2.5 rounded-btn bg-bg-primary/60 border border-border-subtle text-text-primary transition-colors focus:outline-none focus:border-accent"
                    />
                    <ErrorMessage
                      name="name"
                      component="p"
                      className="text-subtitle text-danger"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-nav text-text-muted">
                      {t.emailLabel}
                    </label>
                    <Field
                      name="email"
                      type="email"
                      className="w-full px-4 py-2.5 rounded-btn bg-bg-primary/60 border border-border-subtle text-text-primary transition-colors focus:outline-none focus:border-accent"
                    />
                    <ErrorMessage
                      name="email"
                      component="p"
                      className="text-subtitle text-danger"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-nav text-text-muted">
                    {t.messageLabel}
                  </label>
                  <Field
                    name="message"
                    as="textarea"
                    rows={4}
                    className="w-full px-4 py-2.5 rounded-btn bg-bg-primary/60 border border-border-subtle text-text-primary transition-colors focus:outline-none focus:border-accent"
                  />
                  <ErrorMessage
                    name="message"
                    component="p"
                    className="text-subtitle text-danger"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-3 rounded-btn bg-accent hover:bg-accent-hover text-white font-semibold transition-all duration-200 active:scale-[0.98] cursor-pointer disabled:opacity-60"
                  >
                    {t.submit}
                  </button>

                  {submitted && (
                    <span className="text-subtitle text-success font-medium">
                      {t.sentMessage}
                    </span>
                  )}
                </div>
              </Form>
            )}
          </Formik>
        </Reveal>
      </div>
    </section>
  );
}

export default ContactSection;