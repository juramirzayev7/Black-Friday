import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import Footer from "./components/footer/Footer";
import Navbar from "./components/navbar/Navbar";
import Categories from "./router/category/Categories";
import Home from "./router/home/Home";
import ProductGrid from "./router/product/ProductGrid";
import ProductDetail from "./router/productDetail/ProductDetail";
import Like from './router/like/Like';
import Cart from './router/cart/Cart';

function App() {
  const [likedProducts, setLikedProducts] = useState([]);
  const [cartProducts, setCartProducts] = useState([]);

  const addLike = (product) => {
    setLikedProducts((current) =>
      current.some((item) => item.id === product.id)
        ? current
        : [...current, product],
    );
  };

  const addToCart = (product) => {
    setCartProducts((current) =>
      current.some((item) => item.id === product.id)
        ? current
        : [...current, product],
    );
  };

  return (
    <div className="app">
      <div className="container">
        <div className="app-wr">
          <Navbar />
          <Routes>
            <Route path="/category" element={<Categories />} />
            <Route path="/products" element={<ProductGrid />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route
              path="/like"
              element={<Like likedProducts={likedProducts} />}
            />
            <Route
              path="/cart"
              element={<Cart cartProducts={cartProducts} />}
            />
            <Route
              path="/"
              element={<Home addLike={addLike} addToCart={addToCart} />}
            />
          </Routes>
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default App;
