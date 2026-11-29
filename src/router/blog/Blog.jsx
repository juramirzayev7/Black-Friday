import { FaRegCalendarAlt, FaRegCommentDots, FaUser } from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";
import { useState } from "react";
import ph from "../../assets/ph.svg";
import prots from "../../assets/prots.svg";
import soat from "../../assets/soat.svg";
import "./Blog.css";

const posts = [
  {
    id: 1,
    image: soat,
    author: "Kristin",
    date: "19 Dec, 2013",
    comments: 453,
    title: "Cras nisl dolor, accumsan et metus sit amet, vulputate condimentum dolor.",
    body: "Maecenas scelerisque, arcu quis tempus egestas, ligula diam molestie lectus, tincidunt malesuada arcu metus posuere metus. Nam vitae lectus et lacus malesuada aliquet vel sed arcu. Sed dictum risus sapien ut lobortis metus aliquet."
  },
  {
    id: 2,
    image: prots,
    author: "Robert",
    date: "28 Nov, 2015",
    comments: 738,
    title: "Curabitur pulvinar aliquam lectus, non blandit erat mattis vitae.",
    body: "Mauris scelerisque odio id rutrum volutpat. Pellentesque urna odio, vulputate at tortor vitae, hendrerit blandit lorem. Donec convallis ligula vel est pharetra, elementum pellentesque dui sodales."
  },
  {
    id: 3,
    image: ph,
    author: "Arlene",
    date: "9 May, 2014",
    comments: 826,
    title: "Curabitur massa orci, consectetur et blandit ac, auctor et tellus.",
    body: "Pellentesque vestibulum lorem vel gravida aliquam. Morbi porta, odio id suscipit mattis, risus augue condimentum purus, sit amet efficitur lorem lectus at nisl. Nunc vel nisi vel metus sagittis mollis."
  },
];

function Blog() {
  const [openPost, setOpenPost] = useState(null);

  return (
    <div className="blog-page">
      <div className="blog-header">
        <h1 className="blog-title">Latest News</h1>
        <p className="blog-subtitle">Insights, tips and updates from our team</p>
      </div>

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
                  <FaRegCalendarAlt className="blog-meta-icon" /> {post.date}
                </span>
                <span className="blog-meta-item">
                  <FaRegCommentDots className="blog-meta-icon" /> {post.comments}
                </span>
              </div>
              <h2 className="blog-post-title">{post.title}</h2>
              <p className="blog-post-text">
                {openPost === post.id ? post.body : post.body.slice(0, 110) + "..."}
              </p>
              {openPost === post.id ? (
                <button
                  className="blog-read-btn"
                  onClick={() => setOpenPost(null)}
                >
                  SHOW LESS <FaArrowRightLong />
                </button>
              ) : (
                <button
                  className="blog-read-btn"
                  onClick={() => setOpenPost(post.id)}
                >
                  READ MORE <FaArrowRightLong />
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Blog;