import { useState } from "react";
import {
  IconFeather,
  IconShoppingBag,
  IconMenu2,
  IconX,
} from "@tabler/icons-react";

const navLinkStyle = {
  color: "#3D2B2E",
  textDecoration: "none",
  fontSize: "14px",
  fontWeight: 500,
};

export default function Header({ cartCount, onCartClick }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "20px 6vw",
          borderBottom: "1px solid #EAD9D2",
          position: "sticky",
          top: 0,
          background: "#FBF4F0",
          zIndex: 10,
        }}
      >
        <a
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            textDecoration: "none",
            color: "#3D2B2E",
          }}
        >
          <IconFeather size={24} color="#C9667A" />
          <span
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: "22px",
              fontWeight: 600,
              letterSpacing: "0.5px",
            }}
          >
            Maluvi Store
          </span>
        </a>

        <nav className="desktop-nav" style={{ display: "none" }}>
          <a href="/#materiais" style={navLinkStyle}>
            Materiais
          </a>
          <a href="/#ebooks" style={navLinkStyle}>
            Ebooks
          </a>
          <a href="/#blog" style={navLinkStyle}>
            Blog
          </a>
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <button
            onClick={onCartClick}
            aria-label="Carrinho"
            style={{
              position: "relative",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "6px",
              color: "#3D2B2E",
            }}
          >
            <IconShoppingBag size={22} />
            {cartCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-2px",
                  right: "-2px",
                  background: "#C9667A",
                  color: "#FBF4F0",
                  fontSize: "11px",
                  borderRadius: "50%",
                  width: "16px",
                  height: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {cartCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setMenuOpen((m) => !m)}
            aria-label="Menu"
            className="mobile-menu-btn"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "6px",
              color: "#3D2B2E",
              display: "flex",
            }}
          >
            {menuOpen ? <IconX size={22} /> : <IconMenu2 size={22} />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          className="mobile-menu"
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "12px 6vw 20px",
            borderBottom: "1px solid #EAD9D2",
            gap: "14px",
          }}
        >
          <a href="/#materiais" style={navLinkStyle} onClick={() => setMenuOpen(false)}>
            Materiais
          </a>
          <a href="/#ebooks" style={navLinkStyle} onClick={() => setMenuOpen(false)}>
            Ebooks
          </a>
          <a href="/#blog" style={navLinkStyle} onClick={() => setMenuOpen(false)}>
            Blog
          </a>
        </div>
      )}
    </>
  );
}
