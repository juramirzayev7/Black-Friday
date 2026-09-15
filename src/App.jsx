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
import Shop from './router/shop/Shop';
import Compare from './router/compare/Compare';
import Help from './router/help/Help';
import Account from './router/account/Account';
import Blog from './router/blog/Blog';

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

  const removeFromLike = (productId) => {
    setLikedProducts((current) => current.filter((item) => item.id !== productId));
  };

  const addToCart = (product) => {
    setCartProducts((current) =>
      current.some((item) => item.id === product.id)
        ? current
        : [...current, product],
    );
  };

  const removeFromCart = (productId) => {
    setCartProducts((current) => current.filter((item) => item.id !== productId));
  };

  return (
    <div className="app">
      <div className="container">
        <div className="app-wr">
          <Navbar likeCount={likedProducts.length} cartCount={cartProducts.length} />
          <Routes>
            <Route path="/shop" element={<Shop addLike={addLike} addToCart={addToCart} />} />
            <Route path="/compare" element={<Compare addToCart={addToCart} />} />
            <Route path="/help" element={<Help />} />
            <Route path="/account" element={<Account />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/category" element={<Categories />} />
            <Route path="/products" element={<ProductGrid addLike={addLike} addToCart={addToCart} />} />
            <Route path="/product/:id" element={<ProductDetail addLike={addLike} addToCart={addToCart} />} />
            <Route
              path="/like"
              element={<Like likedProducts={likedProducts} removeFromLike={removeFromLike} />}
            />
            <Route
              path="/cart"
              element={<Cart cartProducts={cartProducts} removeFromCart={removeFromCart} />}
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
