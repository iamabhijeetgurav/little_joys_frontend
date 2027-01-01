import Footer from "../../Components/Footer/Footer"
import Header from "../../Components/Header/Header"
import shopConfig from "../../config/shopConfig"
import "./RefundPolicy.css"

const RefundPolicy = () => {
    const supportEmail = shopConfig.email || 'the email address listed on this website'
    const emailLink = shopConfig.email ? `mailto:${shopConfig.email}` : null

    return (
        <div className="refund-policy-page">
            <Header />

            <main>
                <header className="refund-policy-hero">
                    <p className="refund-policy-kicker">Simple &amp; transparent</p>
                    <h1>Refund Policy</h1>
                    <p className="refund-policy-intro">
                        Little Joys currently accepts cash on delivery. This policy explains how
                        cancellations and eligible order issues are handled for COD orders.
                    </p>
                </header>

                <div className="refund-policy-layout">
                    <nav className="refund-policy-nav" aria-label="Refund policy sections">
                        <strong>On this page</strong>
                        <a href="#payment">Payment method</a>
                        <a href="#cancellations">Cancellations</a>
                        <a href="#issues">Order issues</a>
                        <a href="#not-eligible">Not eligible</a>
                        <a href="#contact">Contact us</a>
                    </nav>

                    <article className="refund-policy-content">
                        <section id="payment">
                            <h2>1. Cash on delivery</h2>
                            <div className="refund-policy-highlight">
                                <strong>Good to know</strong>
                                <span>We do not currently collect online payments. Payment is made to the delivery representative when the order is delivered.</span>
                            </div>
                            <p>Because online payment is not collected, there is generally no digital payment to refund for a cancelled COD order or an order that is refused before payment is made.</p>
                        </section>

                        <section id="cancellations">
                            <h2>2. Cancellations</h2>
                            <p>Please contact us as soon as possible if you need to cancel or change an order. Cakes may be specially prepared, so cancellation or change availability depends on how far production has progressed.</p>
                            <p>If an order has already been prepared or dispatched, it may not be possible to cancel or change it.</p>
                        </section>

                        <section id="issues">
                            <h2>3. Damaged or incorrect orders</h2>
                            <p>If the cake delivered is incorrect or arrives damaged, please contact us promptly after delivery. Where possible, include the order details and clear photos so we can review the issue.</p>
                            <p>Depending on the circumstances, a suitable remedy may include a replacement, correction of the order or another resolution agreed with our team. Because no online payment is taken, any approved remedy will be arranged directly and will not follow an online-card refund process.</p>
                        </section>

                        <section id="not-eligible">
                            <h2>4. When a refund or replacement may not apply</h2>
                            <p>Requests may not be eligible where taste preferences or design expectations differ from the approved order, an incorrect address or unavailable recipient causes delivery failure, or the issue is reported after the cake has been consumed or significantly handled.</p>
                            <p>For best results, inspect the order at delivery and raise any concern immediately so the details can be confirmed.</p>
                        </section>

                        <section id="contact">
                            <h2>5. Contact us</h2>
                            <p>For cancellation requests or issues with an order, contact us at {emailLink ? <a href={emailLink}>{supportEmail}</a> : supportEmail}. Please include your order details and a brief description of the issue.</p>
                            <div className="refund-policy-note">
                                Every request is reviewed on its individual circumstances. Cash collected for an order is not refunded through this website.
                            </div>
                        </section>
                    </article>
                </div>
            </main>

            <Footer />
        </div>
    )
}

export default RefundPolicy
