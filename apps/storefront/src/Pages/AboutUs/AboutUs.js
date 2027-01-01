import { Link } from "react-router-dom"
import Footer from "../../Components/Footer/Footer"
import Header from "../../Components/Header/Header"
import shopConfig from "../../config/shopConfig"
import redVelvetCake from "../../Assets/Images/Cakes/red-velvet-cake.jpg"
import vanillaCake from "../../Assets/Images/Cakes/vanilla-eggless-cake.jpg"
import "./AboutUs.css"

const AboutUs = () => {
    return (
        <div className="about-us-page">
            <Header />

            <main>
                <section className="about-hero">
                    <div className="about-hero-content">
                        <p className="about-eyebrow">Our story</p>
                        <h1>For the moments that become <em>memories.</em></h1>
                        <p className="about-hero-copy">
                            {shopConfig.name} brings a little more joy to birthdays, anniversaries and all the
                            happy milestones worth gathering for. Choose a cake, make it personal, and let
                            the occasion do the celebrating.
                        </p>
                        <Link className="about-cta" to="/menu">
                            Explore our cakes <span aria-hidden="true">→</span>
                        </Link>
                    </div>

                    <div className="about-photo-collage" aria-label="Little Joys cakes">
                        <div className="about-photo-main">
                            <img src={redVelvetCake} alt="A celebration cake" />
                        </div>
                        <div className="about-photo-small">
                            <img src={vanillaCake} alt="Vanilla cake" />
                        </div>
                        <div className="about-photo-stamp" aria-hidden="true">
                            made for<br />little joys
                        </div>
                    </div>
                </section>

                <section className="about-story">
                    <div className="about-story-inner">
                        <span className="about-story-label">The idea behind us</span>
                        <div>
                            <h2>Life feels sweeter when the little things are celebrated.</h2>
                            <p>
                                Happiness is not always in the grand plan. Sometimes it is a candle-lit table,
                                a favourite flavour, and the right words written across a cake. Our online cake
                                shop is built around that simple idea: help you turn an everyday occasion into
                                something worth remembering.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="about-values">
                    <div className="about-values-heading">
                        <h2>How we think about cake</h2>
                        <p>A simple approach to making every order feel thoughtful and personal.</p>
                    </div>
                    <div className="about-value-grid">
                        <article className="about-value-card">
                            <span className="about-value-number">01</span>
                            <h3>For your occasion</h3>
                            <p>From birthdays to quiet milestones, find a cake that belongs to the moment you are celebrating.</p>
                        </article>
                        <article className="about-value-card">
                            <span className="about-value-number">02</span>
                            <h3>A personal touch</h3>
                            <p>Add your message and make the celebration feel a little more yours.</p>
                        </article>
                        <article className="about-value-card">
                            <span className="about-value-number">03</span>
                            <h3>Simple to order</h3>
                            <p>Browse, choose and place your order online, with less fuss and more room for the joy.</p>
                        </article>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}

export default AboutUs
