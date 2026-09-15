import { FaRegCalendarAlt, FaRegCommentDots, FaUser } from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";
import { Link } from "react-router-dom";
import ph from "../../assets/ph.svg";
import prots from "../../assets/prots.svg";
import soat from "../../assets/soat.svg";
import "./LatestNews.css";

export default function LatestNews() {
  return (
    <div className="latest-news">
      <h2 className="main-title">Latest News</h2>

      <div className="news-grid">
        <div className="news-card">
          <img src={soat} alt="News 1" className="card-image" />
          <div className="card-content">
            <div className="card-meta">
              <span className="meta-item">
                <FaUser className="meta-icon" /> Kristin
              </span>
              <span className="meta-item">
                <FaRegCalendarAlt className="meta-icon" /> 19 Dec, 2013
              </span>
              <span className="meta-item">
                <FaRegCommentDots className="meta-icon" /> 453
              </span>
            </div>
            <h3 className="card-title">
              Cras nisl dolor, accumsan et metus sit amet, vulputate condimentum
              dolor.
            </h3>
            <p className="card-text">
              Maecenas scelerisque, arcu quis tempus egestas, ligula diam
              molestie lectus, tincidunt malesuada arcu metus posuere metus.
            </p>
            <Link to="/blog" className="read-more-btn">
              READ MORE <FaArrowRightLong />
            </Link>
          </div>
        </div>
        <div className="news-card">
          <img src={prots} alt="News 2" className="card-image" />
          <div className="card-content">
            <div className="card-meta">
              <span className="meta-item">
                <FaUser className="meta-icon" /> Robert
              </span>
              <span className="meta-item">
                <FaRegCalendarAlt className="meta-icon" /> 28 Nov, 2015
              </span>
              <span className="meta-item">
                <FaRegCommentDots className="meta-icon" /> 738
              </span>
            </div>
            <h3 className="card-title">
              Curabitur pulvinar aliquam lectus, non blandit erat mattis vitae.
            </h3>
            <p className="card-text">
              Mauris scelerisque odio id rutrum volutpat. Pellentesque urna
              odio, vulputate at tortor vitae, hendrerit blandit lorem.
            </p>
            <Link to="/blog" className="read-more-btn">
              READ MORE <FaArrowRightLong />
            </Link>
          </div>
        </div>
        <div className="news-card">
          <img src={ph} alt="News 3" className="card-image" />
          <div className="card-content">
            <div className="card-meta">
              <span className="meta-item">
                <FaUser className="meta-icon" /> Arlene
              </span>
              <span className="meta-item">
                <FaRegCalendarAlt className="meta-icon" /> 9 May, 2014
              </span>
              <span className="meta-item">
                <FaRegCommentDots className="meta-icon" /> 826
              </span>
            </div>
            <h3 className="card-title">
              Curabitur massa orci, consectetur et blandit ac, auctor et tellus.
            </h3>
            <p className="card-text">
              Pellentesque vestibulum lorem vel gravida aliquam. Morbi porta,
              odio id suscipit mattis, risus augue condimentum purus.
            </p>
            <Link to="/blog" className="read-more-btn">
              READ MORE <FaArrowRightLong />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
