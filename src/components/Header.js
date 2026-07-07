import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Header.css"; // make sure you import the CSS

const Header = () => {
  // Mobile menu එක open ද නැද්ද කියලා බලාගන්න state එකක්
  const [isOpen, setIsOpen] = useState(false);

  // මෙනු එක toggle කරන function එක
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // ලින්ක් එකක් click කරපු ගමන් මෙනු එක වැහෙන්න
  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className="header">
      <div className="header-left">
        <img src="/logo 2.jpeg" alt="NiruWool Logo" className="logo-img" />
      </div>

      {/* 📱 Mobile වලදී විතරක් පේන Hamburger Button එක */}
      <button className="menu-toggle-btn" onClick={toggleMenu}>
        {isOpen ? "✕" : "☰"}
      </button>

      {/* isOpen true නම් 'active' class එක එකතු වෙනවා */}
      <nav className={`nav-links ${isOpen ? "active" : ""}`}>
        <Link to="/" onClick={closeMenu}>Home</Link>
        <Link to="/about" onClick={closeMenu}>About</Link>
        <Link to="/items" onClick={closeMenu}>Items</Link>
        <Link to="/materials" onClick={closeMenu}>Materials</Link>
        <Link to="/feedback" onClick={closeMenu}>Customers Feedback</Link>
        
        {/* 📱 Mobile මෙනු එක ඇතුලට Contact Us බටන් එක දාන්න (ඔයා CSS වල .mobile-cta කියලා දාලා තිබ්බ නිසා) */}
        <div className="mobile-cta">
          <Link to="/contact" className="primary-btn" onClick={closeMenu}>
            Contact Us
          </Link>
        </div>
      </nav>

      {/* 💻 Desktop එකේදී විතරක් පේන Contact Us බටන් එක */}
      <div className="header-cta desktop-cta">
        <Link to="/contact" className="primary-btn">
          Contact Us
        </Link>
      </div>
    </header>
  );
};

export default Header;