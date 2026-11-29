import { FaRegCalendarAlt, FaRegCommentDots, FaUser } from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";
import { Link } from "react-router-dom";

import { ErrorBox, Loader } from "../common/ui";
import { useAsync } from "../../hooks/useAsync";
import { fetchBlogPosts, formatPostDate } from "../../lib/blog";
import "./LatestNews.css";

export default function LatestNews() {
  const { data, loading, error, reload } = useAsync(
    () => fetchBlogPosts(3),
    [],
  );

  if (loading) return <Loader label="Loading news..." />;
  if (error) return <ErrorBox error={error} onRetry={reload} />;

  const posts = data ?? [];

  return (
    <div className="latest-news">
      <h2 className="main-title">Latest News</h2>

      <div className="news-grid">
        {posts.map((post) => (
          <div className="news-card" key={post.id}>
            <img src={post.image} alt={post.title} className="card-image" />
            <div className="card-content">
              <div className="card-meta">
                <span className="meta-item">
                  <FaUser className="meta-icon" /> {post.author}
                </span>
                <span className="meta-item">
                  <FaRegCalendarAlt className="meta-icon" />{" "}
                  {formatPostDate(post)}
                </span>
                <span className="meta-item">
                  <FaRegCommentDots className="meta-icon" /> {post.comments}
                </span>
              </div>
              <h3 className="card-title">{post.title}</h3>
              <p className="card-text">{post.excerpt}</p>
              <Link to="/blog" className="read-more-btn">
                READ MORE <FaArrowRightLong />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
