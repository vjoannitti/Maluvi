import { Link } from "react-router-dom";
import { IconBook2, IconArrowRight } from "@tabler/icons-react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import StitchDivider from "../components/StitchDivider.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { products, ebooks, posts, formatPrice } from "../data/catalog.js";

export default function HomePage({ cartCount, onCartClick }) {
  return (
    <div
      style={{
        fontFamily: "'Inter', sans-serif",
        background: "#FBF4F0",
        color: "#3D2B2E",
        minHeight: "100vh",
      }}
    >
      <Header cartCount={cartCount} onCartClick={onCartClick} />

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
          className="hero-spine"
          style={{
            position: "absolute",
            left: "28px",
            top: 0,
            bottom: 0,
            width: "2px",
            background:
              "repeating-linear-gradient(to bottom, #F7E9E3 0 6px, transparent 6px 16px)",
            opacity: 0.5,
          }}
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
          Material escolar de verdade pra mão, ebooks de resumo pra cabeça, e um
          blog pra te ajudar a estudar sem se perder no caminho.
        </p>
        <a
          href="#materiais"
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
            textDecoration: "none",
          }}
        >
          Ver a vitrine
          <IconArrowRight size={18} />
        </a>
      </section>

      {/* MATERIAIS */}
      <section id="materiais" style={{ padding: "0 6vw 56px" }}>
        <SectionHeading eyebrow="Pra mão" title="Mais pedidos em material escolar" />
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
              <Link
                key={p.id}
                to={`/produto/${p.id}`}
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #EAD9D2",
                  borderRadius: "16px",
                  padding: "24px 18px",
                  textAlign: "center",
                  textDecoration: "none",
                  color: "#3D2B2E",
                  display: "block",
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
              </Link>
            );
          })}
        </div>
      </section>

      <div style={{ padding: "0 6vw" }}>
        <StitchDivider />
      </div>

      {/* EBOOKS */}
      <section id="ebooks" style={{ padding: "56px 6vw" }}>
        <SectionHeading eyebrow="Pra cabeça" title="Resumos em ebook pra revisar rápido" />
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
                <p
                  style={{
                    fontSize: "14px",
                    fontWeight: 600,
                    margin: "0 0 6px",
                    lineHeight: 1.4,
                  }}
                >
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

      <Footer />
    </div>
  );
}
