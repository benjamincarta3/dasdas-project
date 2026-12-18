
import defaultImage from "../assets/images/card-image-2.png";
import { Link } from "react-router-dom";
import arrow from "../assets/icons/arrow.svg";

function PostCard({ postId, title, excerpt, image, category, time, readTime, link }) {
    return (
        <div className="grid-card">
            <img
                src={image || defaultImage}
                alt={title}
                className="post-image"
                loading="lazy"
            />

            <p className="grid-card-info">
                <b>{category || "Technology"}</b> · {time}
            </p>

            <h3 dangerouslySetInnerHTML={{ __html: title }} />

            <div
                className="grid-card-info-2"
                dangerouslySetInnerHTML={{ __html: excerpt }}
            />

            <div className="card-cta-bottom">
                <p className="card-info-footer">{readTime || "Read Article"}</p>

                <div className="card-footer">
                    <p className="card-info-footer2">
                        <Link to={`/details/${postId}`}>
                            Read Full <img className="arrow" src={arrow} alt="arrow" />
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default PostCard;
