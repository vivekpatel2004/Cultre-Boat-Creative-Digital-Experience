
import React from "react";

const footerLinks = {
  explore: [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Our Work", href: "#work" },
    { label: "About Us", href: "#about" },
    { label: "Contact", href: "#contact", data: "contact" },
  ],

  social: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/cultreboat/",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/cultre-boat",
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/CultreBoat/",
    },
  ],
};

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer aria-label="Site footer">
      <div className="wrap">
        <div className="fg">

          {/* Brand */}
          <div className="footer-brand">
            <a
              className="logo"
              href="#home"
              aria-label="Cultre Boat - Home"
            >
              <i aria-hidden="true" />
              Cultre Boat
            </a>

            <p className="lead footer-description">
              We don't just build brands. We build what they stand for.
              An independent creative studio shaping distinctive identities,
              meaningful stories and experiences that move people.
            </p>

            <a
              className="footer-email"
              href="mailto:sanya@cultreboat.com"
            >
              sanya@cultreboat.com
              <span aria-hidden="true"> ↗</span>
            </a>
          </div>

          {/* Explore */}
          <nav aria-label="Footer navigation">
            <h4>Explore</h4>

            {footerLinks.explore.map((link) => (
              <a
                key={link.label}
                href={link.href}
                data-s={link.data}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social */}
          <div>
            <h4>Follow our journey</h4>

            {footerLinks.social.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.label}
                <span aria-hidden="true"> ↗</span>
              </a>
            ))}
          </div>

        </div>

        {/* Copyright */}
        <div className="cp">
          <span>
            © {year} Cultre Boat. All rights reserved.
          </span>

          <span>
            Independent creative studio.
          </span>

          <a href="#home" aria-label="Back to top">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
