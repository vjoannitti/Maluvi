import { useParams, Link } from "react-router-dom";
import { IconArrowLeft, IconShoppingBagPlus } from "@tabler/icons-react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import { products, formatPrice } from "../data/catalog.js";

export default function ProductPage({ cartCount, onAddToCart }) {
  const { id } = useParams();
  const product = products.find((p) => String(p.id) === id);

  if (!product) {
    return (
      <div style={{ fontFamily: "'Inter', sans-serif", minHeight: "100vh" }}>
        <Header cartCount={cartCount} onCartClick={() => {}} />
        <div style={{ padding: "80px 6vw", textAlign: "center" }}>
          <p style={{ fontSize: "16px", color: "#7A5560" }}>
            Esse produto não existe. Volta pra{" "}
            <Link to="/" style={{ color: "#C9667A" }}>
              vitrine
            </Link>
            .
          </p>
        </div>
        <Footer />
      </div>
    );
  }

  const Icon = product.icon;

  return (
    <div
      style={{
        fontFamily: "'Inter', sans-serif",
        background: "#FBF4F0",
        color: "#3D2B2E",
        minHeight: "100vh",
      }}
    >
      <Header cartCount={cartCount} onCartClick={() => {}} />

      <main style={{ padding: "40px 6vw 72px" }}>
        <Link
          to="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            color: "#7A5560",
            textDecoration: "none",
            fontSize: "14px",
            marginBottom: "28px",
          }}
        >
          <IconArrowLeft size={16} />
          Voltar pra vitrine
        </Link>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "40px",
            maxWidth: "880px",
          }}
          className="product-grid"
        >
          <div
            style={{
              background: "#F7E9E3",
              borderRadius: "20px",
              aspectRatio: "1 / 1",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon size={96} color="#C9667A" />
          </div>

          <div>
            <p
              style={{
                fontSize: "12px",
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: "#C9667A",
                fontWeight: 600,
                margin: "0 0 10px",
              }}
            >
              Material escolar
            </p>
            <h1
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: "28px",
                fontWeight: 600,
                margin: "0 0 16px",
                lineHeight: 1.2,
              }}
            >
              {product.name}
            </h1>
            <p
              style={{
                fontSize: "24px",
                fontWeight: 600,
                color: "#C9667A",
                margin: "0 0 20px",
              }}
            >
              {formatPrice(product.price)}
            </p>
            <p
              style={{
                fontSize: "15px",
                color: "#7A5560",
                lineHeight: 1.7,
                margin: "0 0 28px",
              }}
            >
              Esse item ainda não tem uma descrição completa cadastrada — assim
              que você definir o texto final, é só me passar que eu atualizo
              aqui.
            </p>
            <button
              onClick={() => onAddToCart(product)}
              style={{
                background: "#C9667A",
                color: "#FBF4F0",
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
              <IconShoppingBagPlus size={18} />
              Adicionar ao carrinho
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
