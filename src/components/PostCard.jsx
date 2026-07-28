import defaultImage from "../assets/images/card-image-2.png";
import { Link } from "react-router-dom";
import arrow from "../assets/icons/arrow.svg";

function PostCard({ image = defaultImage, category = "Front-end", time = "1 Month Ago", title = "Css Grid", excerpt = "The CSS Grid Layout Module offers a grid-based layout system, with rows and columns, making it easier to design web pages without having to use floats and positioning.", readTime = "12 Min Read" }) {
    return (
        <div className="grid-card">
            <img src={image} alt="grid of content cards" />
            <p className="grid-card-info">
                <b>{category}</b> · {time}
            </p>
            <h3>{title}</h3>
            <p className="grid-card-info-2">
                {excerpt}
            </p>
            <div className="card-cta-bottom">
                <p className="card-info-footer">{readTime}</p>
                <div className="card-footer">
                    <p className="card-info-footer2">
                        <Link to="/details">
                            Read Full <img className="arrow" src={arrow} alt="arrow" />
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default PostCard;
