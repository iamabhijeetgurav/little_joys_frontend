import Footer from "../../Components/Footer/Footer"
import Header from "../../Components/Header/Header"
import shopConfig from "../../config/shopConfig"
import "./PrivacyPolicy.css"

const PrivacyPolicy = () => {
    const supportEmail = shopConfig.email || 'the email address listed on this website'
    const emailLink = shopConfig.email ? `mailto:${shopConfig.email}` : null

    return (
        <div className="privacy-policy-page">
            <Header />

            <main>
                <header className="privacy-policy-hero">
                    <p className="privacy-policy-kicker">Clear &amp; considered</p>
                    <h1>Privacy Policy</h1>
                    <p className="privacy-policy-intro">
                        This page explains what information Little Joys may collect, why we use it,
                        and the choices you have. It is written to be as clear and practical as possible.
                    </p>
                </header>

                <div className="privacy-policy-layout">
                    <nav className="privacy-policy-nav" aria-label="Privacy policy sections">
                        <strong>On this page</strong>
                        <a href="#information">Information</a>
                        <a href="#consent">Consent</a>
                        <a href="#disclosure">Disclosure</a>
                        <a href="#payment">Payment</a>
                        <a href="#third-party">Third parties</a>
                        <a href="#security">Security</a>
                        <a href="#cookies">Cookies</a>
                        <a href="#age">Age of consent</a>
                        <a href="#changes">Changes</a>
                        <a href="#complaints">Complaints</a>
                    </nav>

                    <article className="privacy-policy-content">
                        <section id="information">
                            <h2>1. Information we collect</h2>
                            <p>When you purchase something from our website, we collect the personal information you provide, such as your name, address and email address.</p>
                            <p>When you browse our website, we may also receive your internet protocol (IP) address automatically. This helps us understand information about your browser and operating system.</p>
                            <p>With your permission, we may send you emails about new products and other updates.</p>
                        </section>

                        <section id="consent">
                            <h2>2. Consent</h2>
                            <p>When you provide personal information to complete a transaction, verify a payment, place an order, arrange delivery or return a purchase, we imply that you consent to collecting and using it for that specific purpose.</p>
                            <p>If we ask for personal information for another reason, such as marketing, we will ask for your express consent or give you an opportunity to decline.</p>
                            <p>If you have opted in and later change your mind, you may withdraw your consent at any time by writing to us at {emailLink ? <a href={emailLink}>{supportEmail}</a> : supportEmail}.</p>
                        </section>

                        <section id="disclosure">
                            <h2>3. Disclosure</h2>
                            <p>We may disclose your personal information if required by law or if you violate our Terms of Service.</p>
                        </section>

                        <section id="payment">
                            <h2>4. Payment</h2>
                            <p>At present, orders placed on this website are paid for on delivery. We do not collect or store card, UPI or bank account details on this website.</p>
                            <p>If online payments are introduced in future, they will be processed by a third-party payment gateway that follows the Payment Card Industry Data Security Standard (PCI-DSS), and this policy will be updated before that happens.</p>
                        </section>

                        <section id="third-party">
                            <h2>5. Third-party services</h2>
                            <p>Third-party providers used by us generally collect, use and disclose your information only to the extent necessary to perform the services they provide.</p>
                            <p>Some providers, including payment processors, have their own privacy policies for the information we are required to provide for purchase-related transactions. We recommend reading those policies to understand how they handle personal information.</p>
                            <p>Providers may be located in or operate facilities in jurisdictions different from yours or ours. Your information may become subject to the laws of the jurisdiction in which a provider or its facilities are located.</p>
                            <p>Once you leave our website or are redirected to a third-party website or application, this Privacy Policy and our website Terms of Service no longer apply.</p>
                            <p>Links on our website may direct you away from our site. We are not responsible for the privacy practices of other sites and encourage you to read their privacy statements.</p>
                        </section>

                        <section id="security">
                            <h2>6. Security</h2>
                            <p>To protect your personal information, we take reasonable precautions and follow industry best practices to help prevent inappropriate loss, misuse, access, disclosure, alteration or destruction.</p>
                        </section>

                        <section id="cookies">
                            <h2>7. Cookies</h2>
                            <p>We use cookies to maintain your user session. Cookies used for this purpose are not used to personally identify you on other websites.</p>
                        </section>

                        <section id="age">
                            <h2>8. Age of consent</h2>
                            <p>By using this site, you represent that you are at least the age of majority in your state or province of residence, or that you are the age of majority and have given us consent to allow any minor dependants to use this site.</p>
                        </section>

                        <section id="changes">
                            <h2>9. Changes to this policy</h2>
                            <p>We reserve the right to modify this privacy policy at any time. Please review it frequently. Changes and clarifications take effect immediately when posted on the website.</p>
                            <p>If we make material changes, we will notify you here so you are aware of what information we collect, how we use it and under what circumstances it may be disclosed.</p>
                            <p>If our store is acquired or merged with another company, your information may be transferred to the new owners so that products and services can continue to be offered to you.</p>
                        </section>

                        <section id="complaints">
                            <h2>10. Questions &amp; complaints</h2>
                            <p>To access, correct, amend or delete personal information we hold about you, register a complaint, or request more information, contact us at {emailLink ? <a href={emailLink}>{supportEmail}</a> : supportEmail}.</p>
                            <div className="privacy-policy-note">
                                We aim to respond to privacy questions promptly and handle personal information with care.
                            </div>
                        </section>
                    </article>
                </div>
            </main>

            <Footer />
        </div>
    )
}

export default PrivacyPolicy
