import React, { type CSSProperties } from "react";

export default function StatsStrip() {
  return (
    <div className="wrap strip">
     <div>
      <b data-n="10">
       0
      </b>
      <span>
       Years of storytelling
      </span>
     </div>
     <div>
      <b data-n="50">
       0
      </b>
      <span>
       Brands served
      </span>
     </div>
     <div>
      <b>
       Brand &middot; PR
      </b>
      <span>
       Social &middot; Design
      </span>
     </div>
     <div>
      <a href="mailto:sanya@cultreboat.com">
       sanya@cultreboat.com
      </a>
      <br />
      <span>
       Say hello
      </span>
     </div>
    </div>
  );
}
