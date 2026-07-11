import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "../styles/Header.css";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  // 🌟 Mobile Menu එක ඇරුණාම පසුබිම Scroll වීම සහ දෙපැත්තට පැනීම සම්පූර්ණයෙන්ම නවත්වයි
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // සයිට් එක පහළට scroll කරද්දී header එක සිහින් වී වීදුරු ස්වභාවයක් (Glassmorphism) ගැනීමට
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? "scrolled" : ""} ${isOpen ? "menu-open" : ""}`}>
      <div className="header-container">
        
        {/* LOGO AREA */}
        <Link to="/" className="header-left" onClick={closeMenu}>
          <img src="/logo 2.jpeg" alt="Niruwool Logo" className="logo-img" />
          <span className="logo-text">Niru<span className="logo-text-accent">wool</span></span>
        </Link>

        {/* 📱 HAMBURGER BUTTON */}
        <button 
          className={`menu-toggle-btn ${isOpen ? "open" : ""}`} 
          onClick={toggleMenu}
          aria-label="Toggle navigation"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        {/* NAV LINKS (Slide-in Drawer) */}
        <nav className={`nav-links ${isOpen ? "active" : ""}`}>
          <Link to="/" className={location.pathname === "/" ? "active-link" : ""} onClick={closeMenu}>Home</Link>
          <Link to="/about" className={location.pathname === "/about" ? "active-link" : ""} onClick={closeMenu}>About</Link>
          <Link to="/items" className={location.pathname === "/items" ? "active-link" : ""} onClick={closeMenu}>Collection</Link>
          <Link to="/materials" className={location.pathname === "/materials" ? "active-link" : ""} onClick={closeMenu}>Materials</Link>
          <Link to="/feedback" className={location.pathname === "/feedback" ? "active-link" : ""} onClick={closeMenu}>Feedback</Link>
          
          <div className="mobile-cta">
            <Link to="/contact" className="primary-btn" onClick={closeMenu}>
              Contact Us
            </Link>
          </div>
        </nav>

        {/* 💻 DESKTOP CTA */}
        <div className="header-cta desktop-cta">
          <Link to="/contact" className="primary-btn">
            Contact Us
          </Link>
        </div>

      </div>

      {/* Mobile මෙනුව ඇරුණු විට පිටුපස ඇති දේ වැසීමට ඇති Overlay එක */}
      {isOpen && <div className="menu-overlay" onClick={closeMenu}></div>}
    </header>
  );
};

export default Header;
