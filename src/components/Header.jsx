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
                        <img src={twitter} alt="twitter" />
                    </li>
                    <li>
                        <img src={dot} alt="dot" />
                    </li>
                    <li>
                        <img src={dribbble} alt="dribbble" />
                    </li>
                    <li>
                        <img src={dot} alt="dot" />
                    </li>
                    <li>
                        <img src={figma} alt="figma" />
                    </li>
                    <li>
                        <img src={dot} alt="dot" />
                    </li>
                    <li>
                        <img src={github} alt="github" />
                    </li>
                </ul>
            </div>
        </header>
    )
}

export default Header;