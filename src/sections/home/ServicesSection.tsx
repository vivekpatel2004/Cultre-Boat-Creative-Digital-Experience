import React, { type CSSProperties } from "react";

export default function ServicesSection() {
  return (
    <section id="services">
     <div className="wrap">
      <div className="sh">
       <div>
        <span className="eb rv">
         What we do
        </span>
        <h2 className="rv" style={{"--d": "0.1s", "marginTop": "16px"} as CSSProperties}>
         Three crafts,
         <br />
         <em>
          one
         </em>
         story.
        </h2>
       </div>
       <p className="lead rv" style={{"--d": "0.2s"} as CSSProperties}>
        Pick a craft to explore it.
       </p>
      </div>
      <div className="pn rv" id="pn">
       <div aria-expanded="true" className="p I4 on" role="button" tabIndex={0}>
        <span className="n">
         01
        </span>
        <span className="v">
         Design
        </span>
        <span className="d">
         <h3>
          Design
         </h3>
         <p>
          Identity and visual systems with a clear point of view.
         </p>
         <a className="btn s" data-s="contact" href="#contact">
          Start with design
         </a>
        </span>
       </div>
       <div aria-expanded="false" className="p I5" role="button" tabIndex={0}>
        <span className="n">
         02
        </span>
        <span className="v">
         PR
        </span>
        <span className="d">
         <h3>
          PR
         </h3>
         <p>
          Positioning and press that carry your voice further.
         </p>
         <a className="btn s" data-s="contact" href="#contact">
          Start with PR
         </a>
        </span>
       </div>
       <div aria-expanded="false" className="p I6" role="button" tabIndex={0}>
        <span className="n">
         03
        </span>
        <span className="v">
         Social
        </span>
        <span className="d">
         <h3>
          Social
         </h3>
         <p>
          Content and creators that keep a community talking.
         </p>
         <a className="btn s" data-s="contact" href="#contact">
          Start with social
         </a>
        </span>
       </div>
      </div>
     </div>
    </section>
  );
}
