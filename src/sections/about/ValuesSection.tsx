import React, { type CSSProperties } from "react";

export default function ValuesSection() {
  return (
    <section style={{"paddingTop": "0"} as CSSProperties}>
     <div className="wrap">
      <span className="eb rv">
       What guides us
      </span>
      <div className="vals">
       <div className="v3 rv">
        <small>
         01
        </small>
        <div>
         <h3>
          Close to clients
         </h3>
         <p>
          One conversation, side by side.
         </p>
        </div>
       </div>
       <div className="v3 rv" style={{"--d": "0.1s"} as CSSProperties}>
        <small>
         02
        </small>
        <div>
         <h3>
          One story
         </h3>
         <p>
          Every screen tells the same tale.
         </p>
        </div>
       </div>
       <div className="v3 rv" style={{"--d": "0.2s"} as CSSProperties}>
        <small>
         03
        </small>
        <div>
         <h3>
          Meaningful digital
         </h3>
         <p>
          Experiences with a purpose.
         </p>
        </div>
       </div>
      </div>
     </div>
    </section>
  );
}
