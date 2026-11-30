import { useEffect, useState } from "react";
import { navLinks } from "../Constants/Constant";

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <header className={`navbar ${scrolled ? "scrolled" : "not-scrolled"}`}>
      <div className="inner">
        <a href="#hero" className="logo">
          Abdelrahman Tayara
        </a>
        <nav className="desktop">
          <ul>
            {navLinks.map(({ link, name }) => {
              return (
                <li key={name} className="group">
                  <a href={link}>
                    {name}

                    <span className="underline" />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <a
          href="/Abdelrahman-Mohamed-FrontEnd.pdf"
          download
          className="cv-btn group"
        >
          <div className="inner">
            <span>Download CV</span>
          </div>
        </a>
      </div>
    </header>
  );
};

export default NavBar;
