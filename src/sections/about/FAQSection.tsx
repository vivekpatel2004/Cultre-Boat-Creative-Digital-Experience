import React, { type CSSProperties } from "react";

export default function FAQSection() {
  return (
    <section style={{"paddingTop": "0"} as CSSProperties}>
     <div className="wrap">
      <span className="eb rv">
       Questions
      </span>
      <h2 className="rv" style={{"--d": "0.1s", "margin": "16px 0 40px"} as CSSProperties}>
       Good to
       <em>
        know.
       </em>
      </h2>
      <div className="rv">
       <details open>
        <summary>
         How do we start?
        </summary>
        <p>
         Share your story through the contact form. We reply, talk it
                    through and shape a plan that fits your brand.
        </p>
       </details>
       <details>
        <summary>
         What can you help with?
        </summary>
        <p>
         Brand strategy, design, PR, social media and content, joined
                    into one story.
        </p>
       </details>
       <details>
        <summary>
         Do you work with young brands?
        </summary>
        <p>
         Yes. We work side by side with every client at any stage.
        </p>
       </details>
      </div>
     </div>
    </section>
  );
}
