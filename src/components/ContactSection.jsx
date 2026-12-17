import { useState } from "react";
import { useFormik } from "formik";
import SectionHeader from "./SectionHeader";
import { contactValidationSchema } from "../utils/contactSchema";
import { FiMail, FiMapPin, FiSend, FiCheckCircle } from "react-icons/fi";

function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
    validationSchema: contactValidationSchema,
    onSubmit: (values, { resetForm }) => {
      console.log("Form Payload:", values);
      setSubmitted(true);
      resetForm();
      setTimeout(() => setSubmitted(false), 5000);
    },
  });

  return (
    <section
      id="contact"
      className="py-section-y px-section-x border-t border-border-subtle"
    >
      <SectionHeader
        subtitle="GET IN TOUCH"
        title="Let's Work"
        highlight="Together."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Info */}
        <div className="space-y-6">
          <p className="text-text-muted text-body leading-relaxed">
            Have a project in mind, need a modern React front-end, or looking to
            collaborate? Send me a message and I'll get back to you promptly.
          </p>

          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-4 p-4 bg-bg-surface border border-border-subtle rounded-card">
              <div className="p-3 bg-accent/15 text-accent rounded-btn">
                <FiMail className="text-xl" />
              </div>
              <div>
                <p className="text-subtitle text-text-muted">Email</p>
                <p className="text-nav font-semibold text-text-primary">
                  abdullah.gomaa@example.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-bg-surface border border-border-subtle rounded-card">
              <div className="p-3 bg-accent/15 text-accent rounded-btn">
                <FiMapPin className="text-xl" />
              </div>
              <div>
                <p className="text-subtitle text-text-muted">Location</p>
                <p className="text-nav font-semibold text-text-primary">
                  Egypt — Available for Remote Work
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Formik Form */}
        <form
          onSubmit={formik.handleSubmit}
          className="bg-bg-surface border border-border-subtle rounded-card p-6 sm:p-8 space-y-5"
        >
          <div>
            <label
              htmlFor="name"
              className="block text-nav font-medium text-text-primary mb-2"
            >
              Your Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="John Doe"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.name}
              className="w-full px-4 py-3 bg-bg-primary border border-border-muted focus:border-accent rounded-btn text-nav text-text-primary outline-none transition-colors"
            />
            {formik.touched.name && formik.errors.name && (
              <p className="text-subtitle text-danger mt-1.5">
                {formik.errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-nav font-medium text-text-primary mb-2"
            >
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="john@example.com"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
              className="w-full px-4 py-3 bg-bg-primary border border-border-muted focus:border-accent rounded-btn text-nav text-text-primary outline-none transition-colors"
            />
            {formik.touched.email && formik.errors.email && (
              <p className="text-subtitle text-danger mt-1.5">
                {formik.errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="subject"
              className="block text-nav font-medium text-text-primary mb-2"
            >
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              placeholder="Project Inquiry"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.subject}
              className="w-full px-4 py-3 bg-bg-primary border border-border-muted focus:border-accent rounded-btn text-nav text-text-primary outline-none transition-colors"
            />
            {formik.touched.subject && formik.errors.subject && (
              <p className="text-subtitle text-danger mt-1.5">
                {formik.errors.subject}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-nav font-medium text-text-primary mb-2"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="4"
              placeholder="Tell me about your project..."
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.message}
              className="w-full px-4 py-3 bg-bg-primary border border-border-muted focus:border-accent rounded-btn text-nav text-text-primary outline-none transition-colors resize-none"
            />
            {formik.touched.message && formik.errors.message && (
              <p className="text-subtitle text-danger mt-1.5">
                {formik.errors.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-accent hover:bg-accent-hover text-text-primary text-nav font-semibold rounded-btn flex items-center justify-center gap-2 transition-colors duration-300 cursor-pointer"
          >
            Send Message <FiSend />
          </button>

          {submitted && (
            <div className="flex items-center gap-2 text-success text-nav pt-2">
              <FiCheckCircle />
              <span>Message sent successfully! I'll respond soon.</span>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

export default ContactSection;