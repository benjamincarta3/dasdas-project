
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  getPostById,
  getPostCategory,
  getRelatedPosts,
} from "./services/api";
import arrow from "./assets/icons/arrow.svg";
import "./Details.css";
import Header from "./components/Header";

export default function Details() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [morePosts, setMorePosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch selected article
  useEffect(() => {
    const controller = new AbortController();

    const fetchPost = async () => {
      try {
        setLoading(true);
        setError("");
        setPost(null);

        const response = await getPostById(id, controller.signal);
        setPost(response.data);
      } catch (error) {
        if (controller.signal.aborted) return;
        console.log(error);
        setError("Unable to load this article.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchPost();
    return () => controller.abort();
  }, [id]);

  // Fetch other articles
  useEffect(() => {
    const controller = new AbortController();

    const fetchMorePosts = async () => {
      try {
        const response = await getRelatedPosts(controller.signal);

        const otherPosts = response.data
          .filter((item) => String(item.id) !== String(id))
          .slice(0, 3);

        setMorePosts(otherPosts);
      } catch (error) {
        if (controller.signal.aborted) return;
        console.log("Unable to load more articles:", error);
      }
    };

    fetchMorePosts();
    return () => controller.abort();
  }, [id]);

  // Get article information
  const featuredImage = post?.yoast_head_json?.og_image?.[0]?.url;

  const featuredAuthor =
    post?.yoast_head_json?.author || "TechCrunch";

  const featuredCategory = getPostCategory(post);

  if (loading || (post && String(post.id) !== String(id))) {
    return (
      <div className="container details-page details-loading-page">
        <Header />
        <main
          className="loading-screen details-loading-screen"
          role="status"
          aria-live="polite"
          aria-label="Loading article"
        >
          <div className="loader" aria-hidden="true" />
        </main>
      </div>
    );
  }

  return (
    <div className="container details-page">
      <Header />

      <main>
        {error ? (
          <p>{error}</p>
        ) : post ? (
          <article>
            <div className="container">
              <div className="hero-article">

                <p className="hero-article-headline-block">
                  {featuredCategory} · By {featuredAuthor} ·{" "}
                  {new Date(post.date).toLocaleDateString()}
                </p>

                <h4
                  dangerouslySetInnerHTML={{
                    __html: post.title.rendered,
                  }}
                />

                {featuredImage && (
                  <img
                    src={featuredImage}
                    alt={post.title.rendered}
                    className="card-image-d"
                    fetchPriority="high"
                    decoding="async"
                  />
                )}

                <div
                  className="hero-article-body"
                  dangerouslySetInnerHTML={{
                    __html: post.content.rendered,
                  }}
                />

                <p>
                  <a
                    href={post.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View original article
                  </a>
                </p>

              </div>
            </div>
          </article>
        ) : (
          <p>Article not found.</p>
        )}

        {/* More Articles Section */}
        <section>
          <h3 className="article-section-body">
            More Articles
          </h3>

          <div className="grid-card-container-d">
            {morePosts.map((item) => {
              const image =
                item.yoast_head_json?.og_image?.[0]?.url;
              const category = getPostCategory(item);

              return (
                <div className="grid-card" key={item.id}>

                  {image && (
                    <img
                      src={image}
                      alt={item.title.rendered}
                      loading="lazy"
                      decoding="async"
                    />
                  )}

                  <p className="grid-card-info">
                    <b>{category}</b> ·{" "}
                    {new Date(item.date).toLocaleDateString()}
                  </p>

                  <h3
                    dangerouslySetInnerHTML={{
                      __html: item.title.rendered,
                    }}
                  />

                  <div
                    className="grid-card-info-2"
                    dangerouslySetInnerHTML={{
                      __html: item.excerpt.rendered,
                    }}
                  />

                  <div className="card-cta-bottom">
                    <p className="card-info-footer">
                      Read Article
                    </p>

                    <div className="card-footer">
                      <p className="card-info-footer2">
                        <Link to={`/details/${item.id}`}>
                          Read Full{" "}
                          <img
                            className="arrow"
                            src={arrow}
                            alt="arrow"
                          />
                        </Link>
                      </p>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
