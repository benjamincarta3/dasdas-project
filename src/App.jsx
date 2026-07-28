import optimizingCssImage from "./assets/images/card-image-1.png";
import arrow from "./assets/icons/arrow.svg";
import cardImage2 from "./assets/images/card-image-2.png";
import cardImage3 from "./assets/images/card-image-3.png";
import cardImage4 from "./assets/images/card-image-4.png";
import cardImage5 from "./assets/images/card-image-5.png";
import cardImage6 from "./assets/images/card-image-6.png";
import "./App.css";
import { Link } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PostCard from "./components/PostCard";

function App() {
  return (
    <>
      <Header />

      {/* hero-card-thumbnail */}
      <main className="container">
        <section className="hero-card-thumb">
          <img
            src={optimizingCssImage}
            alt="optimizing-css"
            className="card-image"
          />
          <div className="hero-card-thumb-content">
            <p>
              <b>Front-end</b> · 1 Hour Ago
            </p>
            <h3>Optimizing CSS for faster page loads </h3>
            <p>
              Not long ago I decided to improve the loading times of my website.
              It already loads pretty fast, but I knew there was still room for
              improvement and one of them was CSS loading. I will walk you
              through the process and show you how you can improve your load
              times as well. <br />
              <br />
              <br />
              To see how CSS affects the load time of a webpage we first have to
              know how the browser converts an HTML document into a functional
              webpage...
            </p>

            <div className="card-cta-bottom">
              <p className="card-info-footer">3 Min Read </p>
              <div className="card-footer">
                <p className="card-info-footer2">
                  <Link to="/details">
                    {" "}
                    Read Full <img className="arrow" src={arrow} alt="arrow" />
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="container">
          <div className="grid-card-container">
            <PostCard image={cardImage2} />
            <PostCard image={cardImage3} />
            <PostCard image={cardImage4} />
            <PostCard image={cardImage2} />
            <PostCard image={cardImage3} />
            <PostCard image={cardImage4} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default App;
