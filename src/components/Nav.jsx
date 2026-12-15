import { NAV } from "../data/content";

export default function Nav() {
  return (
    <header className="nav">
      <a className="nav__logo" href="#hero" aria-label="MHK Asif — back to top">
        MHK<span>®</span>
      </a>
      <nav className="nav__links" aria-label="Primary">
        {NAV.map((item) => (
          <a key={item.href} href={item.href} data-cursor>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="nav__status" href="#contact" data-cursor>
        <i />
        Available for work
      </a>
    </header>
  );
}
