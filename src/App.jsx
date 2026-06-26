import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import HomePage from "./pages/HomePage.jsx";
import ProductPage from "./pages/ProductPage.jsx";

export default function App() {
  const [cartCount, setCartCount] = useState(0);

  function handleAddToCart() {
    setCartCount((c) => c + 1);
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage cartCount={cartCount} onCartClick={handleAddToCart} />
          }
        />
        <Route
          path="/produto/:id"
          element={
            <ProductPage cartCount={cartCount} onAddToCart={handleAddToCart} />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
