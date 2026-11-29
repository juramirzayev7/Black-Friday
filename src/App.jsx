import { Route, Routes } from "react-router-dom";

import "./App.css";
import "./styles/common.css";
import Footer from "./components/footer/Footer";
import Navbar from "./components/navbar/Navbar";
import Account from "./router/account/Account";
import Blog from "./router/blog/Blog";
import Cart from "./router/cart/Cart";
import Categories from "./router/category/Categories";
import Checkout from "./router/checkout/Checkout";
import Compare from "./router/compare/Compare";
import Help from "./router/help/Help";
import Home from "./router/home/Home";
import Like from "./router/like/Like";
import Orders from "./router/orders/Orders";
import ProductGrid from "./router/product/ProductGrid";
import ProductDetail from "./router/productDetail/ProductDetail";
import Shop from "./router/shop/Shop";

function App() {
  return (
    <div className="app">
      <div className="container">
        <div className="app-wr">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/products" element={<ProductGrid />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/category" element={<Categories />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/like" element={<Like />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/account" element={<Account />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/help" element={<Help />} />
            <Route path="*" element={<Home />} />
          </Routes>
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default App;
