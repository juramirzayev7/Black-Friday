import { FaRegCalendarAlt, FaRegCommentDots, FaUser } from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";
import { useState } from "react";

import { ErrorBox, Loader } from "../../components/common/ui";
import { useAsync } from "../../hooks/useAsync";
import { fetchBlogPosts, formatPostDate } from "../../lib/blog";
import "./Blog.css";

function Blog() {
  const [openPost, setOpenPost] = useState(null);
  const { data, loading, error, reload } = useAsync(() => fetchBlogPosts(), []);

  if (loading) return <Loader label="Loading blog posts..." />;
  if (error) return <ErrorBox error={error} onRetry={reload} />;

  const posts = data ?? [];

  return (
    <div className="blog-page">
      <div className="blog-header">
        <h1 className="blog-title">Latest News</h1>
        <p className="blog-subtitle">Insights, tips and updates from our team</p>
      </div>

      {posts.length === 0 && <p className="blog-subtitle">No posts published yet.</p>}

      <div className="blog-grid">
        {posts.map((post) => (
          <article className="blog-card" key={post.id}>
            <div className="blog-card-image">
              <img src={post.image} alt={post.title} className="blog-img" />
            </div>
            <div className="blog-card-body">
              <div className="blog-meta">
                <span className="blog-meta-item">
                  <FaUser className="blog-meta-icon" /> {post.author}
                </span>
                <span className="blog-meta-item">
                  <FaRegCalendarAlt className="blog-meta-icon" />{" "}
                  {formatPostDate(post)}
                </span>
                <span className="blog-meta-item">
                  <FaRegCommentDots className="blog-meta-icon" /> {post.comments}
                </span>
              </div>
              <h2 className="blog-post-title">{post.title}</h2>
              <p className="blog-post-text">
                {openPost === post.id ? post.body : `${post.excerpt}...`}
              </p>
              <button
                className="blog-read-btn"
                onClick={() =>
                  setOpenPost(openPost === post.id ? null : post.id)
                }
              >
                {openPost === post.id ? (
                  <>SHOW LESS <FaArrowRightLong /></>
                ) : (
                  <>READ MORE <FaArrowRightLong /></>
                )}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Blog;
