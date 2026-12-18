
import { useEffect, useState } from "react";
import { getPostCategory, getPosts } from "./services/api";
import optimizingCssImage from "./assets/images/card-image-1.png";
import arrow from "./assets/icons/arrow.svg";
import "./App.css";
import { Link } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PostCard from "./components/PostCard";


function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch posts from the API
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await getPosts();
        setPosts(response.data);
      } catch (error) {
        console.log(error);
        setError("Unable to load posts. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  // Get the first post as the featured article
  const featuredPost = posts[0];

  const featuredImage =
    featuredPost?.yoast_head_json?.og_image?.[0]?.url ||
    optimizingCssImage;

  const featuredCategory = getPostCategory(featuredPost);

  const featuredAuthor =
    featuredPost?.yoast_head_json?.author || "TechCrunch";

  return (
    <>
      <Header />

      <main className="container">

        {/* Dynamic Hero Section */}
        {loading ? (
          <p></p>
        ) : error ? (
          <p>{error}</p>
        ) : featuredPost ? (

          <section className="hero-card-thumb">
            <img
              src={featuredImage}
              alt={featuredPost.title.rendered}
              className="card-image"
              fetchPriority="high"
            />

            <div className="hero-card-thumb-content">

              <div className="hero-article-info">
                <p className="hero-meta">
                  <b>{featuredCategory}</b>
                  <span>·</span>
                  {new Date(featuredPost.date).toLocaleDateString()}
                </p>

                <p className="hero-author">
                  By {featuredAuthor}
                </p>

                <h3
                  dangerouslySetInnerHTML={{
                    __html: featuredPost.title.rendered,
                  }}
                />

                <div
                  className="hero-excerpt"
                  dangerouslySetInnerHTML={{
                    __html: featuredPost.excerpt.rendered
                  }}
                />
              </div>

              <div className="card-cta-bottom">
                <p className="card-info-footer">Latest Article</p>

                <div className="card-footer">
                  <p className="card-info-footer2">
                    <Link to={`/details/${featuredPost.id}`}>
                      Read Full
                      <img className="arrow" src={arrow} alt="arrow" />
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </section>

        ) : (
          <p>No featured article available.</p>
        )}

        {/* API posts section */}

        <section className="container">
          <div className="grid-card-container">
            {loading ? (
              <div className="loading-screen">
                <div className="loader"></div>
              </div>
            ) : error ? (
              <p>{error}</p>
            ) : posts.length > 0 ? (
              posts.slice(1).map((post) => {
                const image =
                  post.yoast_head_json?.og_image?.[0]?.url;

                return (
                  <PostCard
                    key={post.id}
                    postId={post.id}
                    title={post.title.rendered}
                    excerpt={post.excerpt.rendered}
                    image={image}
                    category="Technology"
                    time={new Date(post.date).toLocaleDateString()}
                    readTime="Read Article"
                    link={post.link}
                  />
                );
              })
            ) : (
              <p>No posts available.</p>
            )}
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default App;

