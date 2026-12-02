import React, { type CSSProperties } from "react";

export default function CrewSection() {
  return (
    <section>
     <div className="wrap">
      <span className="eb rv">
       The crew
      </span>
      <h2 className="rv" style={{"--d": "0.1s", "marginTop": "16px"} as CSSProperties}>
       Five minds,
       <br />
       <em>
        one
       </em>
       voice.
      </h2>
      <ul className="cr" id="cr">
       <li data-p="I7">
        <small>
         01
        </small>
        <h3>
         Marketers
        </h3>
        <p>
         Turning brand goals into plans that move.
        </p>
       </li>
       <li data-p="I8">
        <small>
         02
        </small>
        <h3>
         Copywriters
        </h3>
        <p>
         Words that sound like the brand, every time.
        </p>
       </li>
       <li data-p="I9">
        <small>
         03
        </small>
        <h3>
         Thinkers
        </h3>
        <p>
         Strategy that finds the story worth telling.
        </p>
       </li>
       <li data-p="I2">
        <small>
         04
        </small>
        <h3>
         Social enthusiasts
        </h3>
        <p>
         Content that feels native to every feed.
        </p>
       </li>
       <li data-p="I5">
        <small>
         05
        </small>
        <h3>
         Visual designers
        </h3>
        <p>
         Identity and design with a clear point of view.
        </p>
       </li>
      </ul>
     </div>
    </section>
  );
}
