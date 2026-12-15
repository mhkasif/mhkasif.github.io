import { useEffect, useState } from "react";
import { EMAIL, RESUME, SOCIALS } from "../data/content";
import { Arrow, Magnetic, SectionLabel } from "./ui";

function useLocalTime() {
  const format = () =>
    new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Karachi",
    }).format(new Date());
  const [time, setTime] = useState(format);
  useEffect(() => {
    const id = setInterval(() => setTime(format()), 20000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const time = useLocalTime();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="section contact char-right">
      <SectionLabel index="06">Contact</SectionLabel>

      <h2 className="contact__title">
        Whenever, wherever.
        <br />
        <span className="serif">We're meant to</span>
        <br />
        work together<em>.</em>
      </h2>

      <div className="contact__row">
        <div className="contact__copy" data-reveal>
          <p>Contact me for full-time jobs, freelance projects or to say hello.</p>
          <p className="muted">
            I have an inbox zero rule so I'll see your message for sure and, I'll reply with at
            least one smiley. I promise.
          </p>
        </div>

        <Magnetic as="button" type="button" className={`email ${copied ? "is-copied" : ""}`} onClick={copy} data-cursor strength={0.2}>
          <span className="email__hint mono">{copied ? "Copied — talk soon!" : "Click to copy"}</span>
          <span className="email__address">{EMAIL}</span>
        </Magnetic>
      </div>

      <ul className="contact__links" data-reveal>
        <li>
          <a href={RESUME.href} download={RESUME.download} data-cursor>
            Resume <Arrow />
          </a>
        </li>
        {SOCIALS.map((s) => (
          <li key={s.label}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" data-cursor>
              {s.label} <Arrow />
            </a>
          </li>
        ))}
      </ul>

      <div className="contact__stage" aria-hidden="true" />

      <footer className="footer mono">
        <span>© {new Date().getFullYear()} MHK Asif</span>
        <span>Pakistan — {time} PKT</span>
        <a href="#hero" data-cursor>
          Back to top ↑
        </a>
      </footer>
    </section>
  );
}
