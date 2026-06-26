import { useState } from "react";
import "./index.css";
import {
  IconFeather,
  IconShoppingBag,
  IconPencil,
  IconNotebook,
  IconHighlight,
  IconRulerMeasure,
  IconBook2,
  IconArrowRight,
  IconMenu2,
  IconX,
} from "@tabler/icons-react";

const products = [
  { id: 1, name: "Kit canetas coloridas", price: 24.9, icon: IconPencil },
  { id: 2, name: "Caderno inteligente A5", price: 39.9, icon: IconNotebook },
  { id: 3, name: "Marca-texto pastel kit 6", price: 18.5, icon: IconHighlight },
  { id: 4, name: "Kit régua e organizadores", price: 29.9, icon: IconRulerMeasure },
];

const ebooks = [
  {
    id: 1,
    title: "Resumo de Contabilidade Empresarial",
    pages: 32,
    price: 14.9,
  },
  {
    id: 2,
    title: "Direito nas Organizações: guia rápido",
    pages: 28,
    price: 12.9,
  },
];

const posts = [
  {
    id: 1,
    title: "5 jeitos de organizar a rotina de estudos sem se afogar",
    minutes: 3,
    color: "#E8B4A8",
  },
  {
    id: 2,
    title: "Como fazer mapas mentais que você realmente vai usar",
    minutes: 5,
    color: "#C9667A",
  },
  {
    id: 3,
    title: "Caderno físico ou resumo digital: o que vale mais a pena?",
    minutes: 4,
    color: "#9C8189",
  },
];

function formatPrice(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function StitchDivider() {
  return (
    <svg
      viewBox="0 0 800 16"
      preserveAspectRatio="none"
      style={{ width: "100%", height: "16px", display: "block" }}
      role="presentation"
      aria-hidden="true"
    >
      <line
        x1="0"
        y1="8"
        x2="800"
        y2="8"
        stroke="#D9B8AE"
        strokeWidth="1.5"
        strokeDasharray="10 8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  return (
    <div
      style={{
        fontFamily: "'Inter', sans-serif",
        background: "#FBF4F0",
        color: "#3D2B2E",
        minHeight: "100vh",
      }}
    >
      {/* HEADER */}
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
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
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
        </div>

        <nav
          style={{
            display: "none",
          }}
          className="desktop-nav"
        >
          <a href="#materiais" style={navLinkStyle}>
            Materiais
          </a>
          <a href="#ebooks" style={navLinkStyle}>
            Ebooks
          </a>
          <a href="#blog" style={navLinkStyle}>
            Blog
          </a>
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <button
            onClick={() => setCartCount((c) => c + 1)}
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
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "6px",
              color: "#3D2B2E",
              display: "flex",
            }}
            className="mobile-menu-btn"
          >
            {menuOpen ? <IconX size={22} /> : <IconMenu2 size={22} />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "12px 6vw 20px",
            borderBottom: "1px solid #EAD9D2",
            gap: "14px",
          }}
          className="mobile-menu"
        >
          <a href="#materiais" style={navLinkStyle} onClick={() => setMenuOpen(false)}>
            Materiais
          </a>
          <a href="#ebooks" style={navLinkStyle} onClick={() => setMenuOpen(false)}>
            Ebooks
          </a>
          <a href="#blog" style={navLinkStyle} onClick={() => setMenuOpen(false)}>
            Blog
          </a>
        </div>
      )}

      {/* HERO — capa de caderno */}
      <section
        style={{
          margin: "40px 6vw 56px",
          background: "#C9667A",
          borderRadius: "20px",
          padding: "64px 8vw",
          position: "relative",
          overflow: "hidden",
          textAlign: "center",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: "28px",
            top: 0,
            bottom: 0,
            width: "2px",
            background: "repeating-linear-gradient(to bottom, #F7E9E3 0 6px, transparent 6px 16px)",
            opacity: 0.5,
          }}
          className="hero-spine"
        />
        <p
          style={{
            fontSize: "13px",
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: "#F7E9E3",
            margin: "0 0 18px",
            fontWeight: 500,
          }}
        >
          Papelaria, resumos e estudo de verdade
        </p>
        <h1
          style={{
            fontFamily: "'Fraunces', serif",
            fontSize: "clamp(32px, 5vw, 52px)",
            fontWeight: 600,
            color: "#FBF4F0",
            margin: "0 0 20px",
            lineHeight: 1.15,
          }}
        >
          Tudo que cabe no seu caderno (e no seu drive)
        </h1>
        <p
          style={{
            fontSize: "16px",
            color: "#F7E9E3",
            maxWidth: "480px",
            margin: "0 auto 32px",
            lineHeight: 1.6,
          }}
        >
          Material escolar de verdade pra mão, ebooks de resumo pra cabeça, e um blog
          pra te ajudar a estudar sem se perder no caminho.
        </p>
        <button
          style={{
            background: "#FBF4F0",
            color: "#C9667A",
            border: "none",
            padding: "14px 28px",
            borderRadius: "10px",
            fontSize: "15px",
            fontWeight: 600,
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          Ver a vitrine
          <IconArrowRight size={18} />
        </button>
      </section>

      {/* MATERIAIS */}
      <section id="materiais" style={{ padding: "0 6vw 56px" }}>
        <SectionHeading
          eyebrow="Pra mão"
          title="Mais pedidos em material escolar"
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "20px",
            marginTop: "28px",
          }}
        >
          {products.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.id}
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #EAD9D2",
                  borderRadius: "16px",
                  padding: "24px 18px",
                  textAlign: "center",
                  transition: "border-color 0.2s",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "84px",
                    background: "#F7E9E3",
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "14px",
                  }}
                >
                  <Icon size={32} color="#C9667A" />
                </div>
                <p style={{ fontSize: "14px", fontWeight: 600, margin: "0 0 6px" }}>
                  {p.name}
                </p>
                <p style={{ fontSize: "14px", color: "#7A5560", margin: 0 }}>
                  {formatPrice(p.price)}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <div style={{ padding: "0 6vw" }}>
        <StitchDivider />
      </div>

      {/* EBOOKS */}
      <section id="ebooks" style={{ padding: "56px 6vw" }}>
        <SectionHeading
          eyebrow="Pra cabeça"
          title="Resumos em ebook pra revisar rápido"
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "20px",
            marginTop: "28px",
          }}
        >
          {ebooks.map((e) => (
            <div
              key={e.id}
              style={{
                background: "#FFFFFF",
                border: "1px solid #EAD9D2",
                borderRadius: "16px",
                padding: "20px",
                display: "flex",
                gap: "16px",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: "52px",
                  height: "68px",
                  background: "#E8B4A8",
                  borderRadius: "8px",
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <IconBook2 size={26} color="#7A3344" />
              </div>
              <div>
                <p style={{ fontSize: "14px", fontWeight: 600, margin: "0 0 4px" }}>
                  {e.title}
                </p>
                <p style={{ fontSize: "12px", color: "#7A5560", margin: "0 0 6px" }}>
                  {e.pages} páginas · PDF
                </p>
                <p style={{ fontSize: "14px", fontWeight: 600, color: "#C9667A", margin: 0 }}>
                  {formatPrice(e.price)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div style={{ padding: "0 6vw" }}>
        <StitchDivider />
      </div>

      {/* BLOG */}
      <section id="blog" style={{ padding: "56px 6vw 72px" }}>
        <SectionHeading eyebrow="Pra ler" title="Do blog" />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "20px",
            marginTop: "28px",
          }}
        >
          {posts.map((post) => (
            <div
              key={post.id}
              style={{
                background: "#FFFFFF",
                border: "1px solid #EAD9D2",
                borderRadius: "16px",
                overflow: "hidden",
              }}
            >
              <div style={{ height: "100px", background: post.color }} />
              <div style={{ padding: "16px 18px" }}>
                <p style={{ fontSize: "14px", fontWeight: 600, margin: "0 0 6px", lineHeight: 1.4 }}>
                  {post.title}
                </p>
                <p style={{ fontSize: "12px", color: "#7A5560", margin: 0 }}>
                  {post.minutes} min de leitura
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          borderTop: "1px solid #EAD9D2",
          padding: "28px 6vw",
          textAlign: "center",
          fontSize: "13px",
          color: "#7A5560",
        }}
      >
        Maluvi Store — feito com carinho pra quem estuda de verdade.
      </footer>
    </div>
  );
}

function SectionHeading({ eyebrow, title }) {
  return (
    <div>
      <p
        style={{
          fontSize: "12px",
          letterSpacing: "2px",
          textTransform: "uppercase",
          color: "#C9667A",
          fontWeight: 600,
          margin: "0 0 8px",
        }}
      >
        {eyebrow}
      </p>
      <h2
        style={{
          fontFamily: "'Fraunces', serif",
          fontSize: "26px",
          fontWeight: 600,
          margin: 0,
          color: "#3D2B2E",
        }}
      >
        {title}
      </h2>
    </div>
  );
}

const navLinkStyle = {
  color: "#3D2B2E",
  textDecoration: "none",
  fontSize: "14px",
  fontWeight: 500,
};
