import Footer from "../../Components/Footer/Footer"
import Header from "../../Components/Header/Header"
import shopConfig from "../../config/shopConfig"
import "./TermsOfUse.css"

const TermsOfUse = () => {
    const supportEmail = shopConfig.email || 'the email address listed on this website'
    const emailLink = shopConfig.email ? `mailto:${shopConfig.email}` : null

    return (
        <div className="terms-of-use-page">
            <Header />

            <main>
                <header className="terms-of-use-hero">
                    <p className="terms-of-use-kicker">Using Little Joys</p>
                    <h1>Terms of Use</h1>
                    <p className="terms-of-use-intro">
                        These terms explain the rules for using our website and placing an order.
                        By using Little Joys, you agree to the terms below.
                    </p>
                </header>

                <div className="terms-of-use-layout">
                    <nav className="terms-of-use-nav" aria-label="Terms of use sections">
                        <strong>On this page</strong>
                        <a href="#website">Using the website</a>
                        <a href="#orders">Orders</a>
                        <a href="#payment">Cash on delivery</a>
                        <a href="#products">Products &amp; delivery</a>
                        <a href="#accounts">Accounts</a>
                        <a href="#acceptable-use">Acceptable use</a>
                        <a href="#changes">Changes</a>
                        <a href="#contact">Contact</a>
                    </nav>

                    <article className="terms-of-use-content">
                        <section id="website">
                            <h2>1. Using this website</h2>
                            <p>You may use this website for personal, lawful purposes such as browsing cakes, placing an order and managing account features made available to you.</p>
                            <p>Product information, availability, prices and delivery options may change. We aim to keep information accurate, but errors or omissions can occur.</p>
                        </section>

                        <section id="orders">
                            <h2>2. Orders</h2>
                            <p>Placing an order is an offer to purchase subject to confirmation and availability. We may contact you to confirm details, delivery feasibility or an issue with the order.</p>
                            <p>An order is confirmed only when accepted by Little Joys. We reserve the right to decline or cancel an order where information is incomplete, delivery is unavailable, or circumstances outside reasonable control prevent fulfilment.</p>
                        </section>

                        <section id="payment">
                            <h2>3. Payment</h2>
                            <p>At present, orders are delivered and paid for using cash on delivery. No card, UPI or bank account payment is collected through this website.</p>
                            <p>Please ensure the correct cash amount is available when the order is delivered. If online payments are introduced later, additional payment terms will be provided before such payment is requested.</p>
                        </section>

                        <section id="products">
                            <h2>4. Products and delivery</h2>
                            <p>Cakes are custom food products. Colours, decorations and presentation may vary slightly from website images. Images are provided as illustrations and are not guaranteed to be an exact representation.</p>
                            <p>Delivery timing is an estimate and may be affected by distance, weather, traffic or order volume. Please provide accurate contact and address details and make sure someone is available to receive the order.</p>
                        </section>

                        <section id="accounts">
                            <h2>5. Accounts</h2>
                            <p>If you create an account or sign in, you are responsible for keeping your login details secure and providing accurate information.</p>
                            <p>You must not use another person's account or allow unauthorised access. Tell us promptly if you believe your account has been compromised.</p>
                        </section>

                        <section id="acceptable-use">
                            <h2>6. Acceptable use</h2>
                            <p>You must not misuse the website, attempt unauthorised access, interfere with its operation, introduce harmful code, scrape it abusively, or use it for fraudulent or unlawful activity.</p>
                            <p>We may restrict or suspend access where misuse or conduct reasonably risks the website, customers or our operations.</p>
                        </section>

                        <section id="changes">
                            <h2>7. Changes to these terms</h2>
                            <p>We may update these terms to reflect changes to the website or its operations. Updated terms apply when posted on this page. Continued use of the website after changes constitutes acceptance of the updated terms.</p>
                        </section>

                        <section id="contact">
                            <h2>8. Contact us</h2>
                            <p>Questions about these terms or our website can be sent to {emailLink ? <a href={emailLink}>{supportEmail}</a> : supportEmail}.</p>
                            <div className="terms-of-use-note">
                                Please review the Refund Policy and Privacy Policy alongside these terms for more detail about cancellations and personal information.
                            </div>
                        </section>
                    </article>
                </div>
            </main>

            <Footer />
        </div>
    )
}

export default TermsOfUse
