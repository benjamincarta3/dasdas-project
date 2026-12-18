import logo from "../assets/images/dasdas-logo.png";
import twitter from "../assets/icons/twitter.svg";
import dribbble from "../assets/icons/dribbble.svg";
import figma from "../assets/icons/figma.svg";
import github from "../assets/icons/github.svg";
import dot from "../assets/icons/dot.svg";


function Header() {
    return (
        <header className="container">
            <img src={logo} alt="logo" width="80" height="80" />

            <div className="items">
                <ul>
                    <li>
                        <a
                            href="https://x.com/yourusername"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Twitter / X"
                        >
                            <img src={twitter} alt="Twitter" />
                        </a>
                    </li>

                    <li><img src={dot} alt="" /></li>

                    <li>
                        <a
                            href="https://dribbble.com/yourusername"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Dribbble"
                        >
                            <img src={dribbble} alt="Dribbble" />
                        </a>
                    </li>

                    <li><img src={dot} alt="" /></li>

                    <li>
                        <a
                            href="https://www.figma.com/@yourusername"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Figma"
                        >
                            <img src={figma} alt="Figma" />
                        </a>
                    </li>

                    <li><img src={dot} alt="" /></li>

                    <li>
                        <a
                            href="https://github.com/yourusername"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                        >
                            <img src={github} alt="GitHub" />
                        </a>
                    </li>
                </ul>
            </div>
        </header>
    );
}

export default Header;
