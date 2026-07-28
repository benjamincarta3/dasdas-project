import logo from './assets/images/dasdas-logo.png'
import twitter from './assets/icons/twitter.svg'
import dribbble from './assets/icons/dribbble.svg'
import figma from './assets/icons/figma.svg'
import github from './assets/icons/github.svg'
import dot from './assets/icons/dot.svg'
import arrow from './assets/icons/arrow.svg'
import cardImage6 from './assets/images/card-image-6.png'
import cardImage2 from './assets/images/card-image-2.png'
import cardImage3 from './assets/images/card-image-3.png'
import cardImage4 from './assets/images/card-image-4.png'
import React from 'react'
import { Link } from 'react-router-dom'
import './Details.css'
import Header from './components/Header'

export default function Details() {
    return (
        <div className="container details-page">
            <Header />
            <main>
                <article>
                    <div className="container">
                        <div className="hero-article">
                            <p className="hero-article-headline-block">By Ryan Jackson · 2 Month Ago </p>
                            <h4>Optimizing CSS for faster page loads </h4>
                            <p className="hero-article-body">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                                incididunt ut labore et
                                dolore magna aliqua. Nunc non blandit massa enim. Pulvinar sapien et ligula ullamcorper malesuada proin
                                libero nunc consequat. Aliquam sem fringilla ut morbi tincidunt augue interdum velit. Tellus elementum
                                sagittis vitae et leo duis ut diam. Eget nullam non nisi est sit amet. Dignissim suspendisse in est ante
                                in nibh mauris. Nec feugiat in fermentum posuere urna. Diam in arcu cursus euismod quis viverra.
                                Facilisis mauris sit amet massa vitae tortor condimentum lacinia. Diam quam nulla porttitor massa id
                                neque aliquam vestibulum morbi. Sed egestas egestas fringilla phasellus faucibus scelerisque eleifend.
                                Sed elementum tempus egestas sed sed risus pretium quam vulputate. Lacus sed turpis tincidunt id aliquet
                                risus feugiat in ante. Viverra nibh cras pulvinar mattis nunc sed blandit libero. Morbi tincidunt augue
                                interdum velit euismod in. Accumsan lacus vel facilisis volutpat est velit egestas dui. Erat
                                pellentesque adipiscing commodo elit at imperdiet. Quis risus sed vulputate odio ut. Nulla aliquet enim
                                tortor at auctor urna.</p>
                            <img src={cardImage6} alt="card grid layout" className="card-image-d" />
                            <p className="hero-article-body">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
                                dolore magna aliqua. Nunc non blandit massa enim. Pulvinar sapien et ligula ullamcorper malesuada proin
                                libero nunc consequat. Aliquam sem fringilla ut morbi tincidunt augue interdum velit. Tellus elementum
                                sagittis vitae et leo duis ut diam. Eget nullam non nisi est sit amet. Dignissim suspendisse in est ante
                                in nibh mauris. Nec feugiat in fermentum posuere urna. Diam in arcu cursus euismod quis viverra.
                                Facilisis mauris sit amet massa vitae tortor condimentum lacinia. Diam quam nulla porttitor massa id
                                neque aliquam vestibulum morbi. Sed egestas egestas fringilla phasellus faucibus scelerisque eleifend.
                                Sed elementum tempus egestas sed sed risus pretium quam vulputate. Lacus sed turpis tincidunt id aliquet
                                risus feugiat in ante. Viverra nibh cras pulvinar mattis nunc sed blandit libero. Morbi tincidunt augue
                                interdum velit euismod in. Accumsan lacus vel facilisis volutpat est velit egestas dui. Erat
                                pellentesque adipiscing commodo elit at imperdiet. Quis risus sed vulputate odio ut. Nulla aliquet enim
                                tortor at auctor urna. <br /><br />

                                Proin fermentum leo vel orci porta non pulvinar neque. In egestas erat imperdiet sed euismod nisi porta
                                lorem. Metus vulputate eu scelerisque felis imperdiet proin fermentum. Luctus venenatis lectus magna
                                fringilla. Nunc scelerisque viverra mauris in aliquam. Et molestie ac feugiat sed lectus vestibulum
                                mattis. Sem et tortor consequat id porta nibh venenatis cras sed. Sed felis eget velit aliquet sagittis
                                id. Auctor neque vitae tempus quam pellentesque nec nam aliquam sem. Tincidunt ornare massa eget egestas
                                purus viverra accumsan in. Aliquet lectus proin nibh nisl condime.</p>
                        </div>
                    </div>
                </article>
                <h3 className="article-section-body">More Articles</h3>
                {/* post card start */}
                <div className="grid-card-container-d">
                    <div className="grid-card">
                        <img src={cardImage2} alt="grid of content cards" />
                        <p className="grid-card-info"><b>Front-end</b> · 1 Month Ago </p>
                        <h3>Css Grid</h3>
                        <p className="grid-card-info-2">The CSS Grid Layout Module offers a grid-based layout system, with rows
                            and
                            columns, making it easier
                            to design web pages without having to use floats and positioning.</p>
                        <div className="card-cta-bottom">
                            <p className="card-info-footer">12 Min Read</p>
                            <div className="card-footer">
                                <p className="card-info-footer2"><Link to="/details"> Read Full <img className="arrow" src={arrow} alt="arrow" /></Link></p>
                            </div>
                        </div>
                    </div>
                    {/* post card end */}

                    {/* post card start */}
                    <div className="grid-card">
                        <img src={cardImage3} alt="grid of content cards" />
                        <p className="grid-card-info"><b>Front-end</b> · 2 Month Ago </p>
                        <h3>Colors in Css</h3>
                        <p className="grid-card-info-2">Colors play a vital role in making a web page usable or not. In CSS, we
                            can control the foreground and background color of an element with the color and background
                            properties.</p>
                        <div className="card-cta-bottom">
                            <p className="card-info-footer">8 Min Read</p>
                            <div className="card-footer">
                                <p className="card-info-footer2"><Link to="/details"> Read Full <img className="arrow" src={arrow} alt="arrow" /></Link></p>
                            </div>
                        </div>
                    </div>
                    {/* post card end */}

                    {/* post card start */}
                    <div className="grid-card">
                        <img src={cardImage4} alt="grid of content cards" />
                        <p className="grid-card-info"><b>Front-end</b> · 2 Month Ago </p>
                        <h3>Css Variables</h3>
                        <p className="grid-card-info-2">CSS variables are custom properties that cascade normally and even
                            inherit.
                            They start with a reserved -- prefix, and there are no real rules about their value.</p>
                        <div className="card-cta-bottom">
                            <p className="card-info-footer">10 Min Read</p>
                            <div className="card-footer">
                                <p className="card-info-footer2"><Link to="/details"> Read Full <img className="arrow" src={arrow} alt="arrow" /></Link></p>
                            </div>
                        </div>
                    </div>
                    {/* post card end */}
                </div>

            </main>

        </div >
    )
}
