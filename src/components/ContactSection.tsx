
import React, { type CSSProperties } from "react";

const headingStyle = {
  "--d": "0.1s",
  marginTop: "16px",
} as CSSProperties;

const descriptionStyle = {
  marginTop: "22px",
} as CSSProperties;

const thankYouStyle = {
  margin: "0 auto 22px",
} as CSSProperties;

const services = ["Design", "PR", "Social", "Everything"];

export default function ContactSection() {
  return (
    <section
      id="contact"
      style={{ background: "var(--bg)" } as CSSProperties}
      aria-labelledby="contact-heading"
    >
      <div className="wrap cg">
        {/* Contact introduction */}
        <div>
          <span className="eb rv">
            CONTACT
          </span>

          <h2
            className="rv"
            id="contact-heading"
            style={headingStyle}
          >
            Let's build
            <br />
            something
            <em> meaningful.</em>
          </h2>

          <p className="lead rv" style={descriptionStyle}>
            Tell us what you're working on, what you're imagining,
            or where you need a creative partner.
          </p>

          <ul className="cl rv">
            <li>
              <a href="mailto:sanya@cultreboat.com">
                sanya@cultreboat.com
              </a>
            </li>
            <li>
              <a
                href="https://www.cultreboat.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                cultreboat.com
              </a>
            </li>
          </ul>
        </div>

        {/* Project enquiry form */}
        <form className="rv" id="cf" noValidate>
          <div className="fm">
            <div className="f">
              <input
                autoComplete="name"
                id="fn"
                name="name"
                placeholder=" "
                type="text"
                aria-label="Your name"
              />

              <label htmlFor="fn">
                Your name
              </label>

              <span className="er">
                Please add your name
              </span>
            </div>

            <div className="f">
              <input
                autoComplete="email"
                id="fe"
                name="email"
                placeholder=" "
                type="email"
                aria-label="Email address"
              />

              <label htmlFor="fe">
                Email address
              </label>

              <span className="er">
                Please add a valid email
              </span>
            </div>

            <div
              aria-label="Select the services you're interested in"
              className="ints"
              role="group"
            >
              {services.map((service) => (
                <button
                  key={service}
                  type="button"
                  aria-pressed="false"
                >
                  {service}
                </button>
              ))}
            </div>

            <div className="f">
              <textarea
                id="fm"
                name="message"
                placeholder=" "
                rows={4}
                aria-label="Tell us about your project"
              />

              <label htmlFor="fm">
                Tell us about your project
              </label>

              <span className="er">
                Tell us a little more (10+ characters)
              </span>
            </div>

            <button className="btn" type="submit">
              Send enquiry

              <svg
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                viewBox="0 0 24 24"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>

          {/* Submission feedback */}
          <div className="thx" role="status" aria-live="polite">
            <h3>
              Thank you ✦
            </h3>

            <p className="lead" style={thankYouStyle}>
              Your email draft is ready. If it didn't open,
              you can open it manually below.
            </p>

            <a
              className="btn"
              href="mailto:sanya@cultreboat.com"
              id="mt"
            >
              Open email draft
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}
