import Banner from "../../components/banner/Banner";
import BestDeals from "../../components/bestDeal/BestDeals";
import DualPromoBanners from "../../components/dualPromo/DualPromoBanners";
import FeaturedProducts from "../../components/featuredProduct/FeaturedProducts";
import Features from "../../components/features/Features";
import LatestNews from "../../components/latestNew/LatestNews";
import MacbookPromoBanner from "../../components/macbook/MacbookPromoBanner";
import ProductListsGrid from "../../components/productLists/ProductListsGrid";
import ShopWithCategories from "../../components/shop/ShopWithCategories";
import SubscribeSection from "../../components/subscribeSec/SubscribeSection";
import "./Home.css";

const Home = ({ addLike, addToCart }) => {
  return (
    <div className="home">
      <Banner />
      <Features />
      <BestDeals addLike={addLike} addToCart={addToCart} />
      <ShopWithCategories />
      <FeaturedProducts addLike={addLike} addToCart={addToCart} />
      <DualPromoBanners />
      <MacbookPromoBanner />
      <ProductListsGrid addLike={addLike} addToCart={addToCart} />
      <LatestNews />
      <SubscribeSection />
    </div>
  );
};

export default Home;
