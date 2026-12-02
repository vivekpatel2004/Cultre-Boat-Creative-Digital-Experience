
import React, { type CSSProperties } from "react";

const steps = [
  {
    number: "01",
    title: "Decode",
    description:
      "Strategic positioning that defines your brand, its purpose, audience, and unique voice.",
  },
  {
    number: "02",
    title: "Shape",
    description:
      "A distinctive identity built through visual language, typography, and brand storytelling.",
  },
  {
    number: "03",
    title: "Create",
    description:
      "Thoughtful print and digital experiences, campaigns, and creative brand collateral.",
  },
  {
    number: "04",
    title: "Amplify",
    description:
      "Meaningful content, creative partnerships, and strategic direction that drive lasting growth.",
  },
];

const headingStyle = {
  "--d": "0.1s",
  margin: "16px 0 18px",
} as CSSProperties;

const leadStyle = {
  "--d": "0.2s",
} as CSSProperties;

export default function ProcessSection() {
  return (
    <section
      className="pr"
      id="process"
      aria-labelledby="process-heading"
    >
      <div className="lt">
        <span className="eb rv">
          How we work
        </span>

        <h2
          className="rv"
          id="process-heading"
          style={headingStyle}
        >
          Four <em>moves.</em>
        </h2>

        <p className="lead rv" style={leadStyle}>
          From first idea to lasting growth.
        </p>
      </div>

      <div
        className="stp"
        id="stp"
        aria-label="Our four-step creative process"
      >
        <div className="ln" aria-hidden="true" />
        <div className="fl" id="fl" aria-hidden="true" />

        {steps.map((step) => (
          <article className="s" key={step.number}>
            <small>{step.number}</small>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
