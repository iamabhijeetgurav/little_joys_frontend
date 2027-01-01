import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import Carousel from "react-multi-carousel"
import "react-multi-carousel/lib/styles.css"
import Header from "../../Components/Header/Header"
import Footer from "../../Components/Footer/Footer"
import CakeService from "../../Service/CakeService/CakeService"
import HomeCakeCard from "../../Components/HomeCakeCard/HomeCakeCard"
import christmasBanner from "../../Assets/Images/Carousel/BANNER-CHRISTMAS-CAKES.png"
import specialOccasionBanner from "../../Assets/Images/Carousel/BANNER-SPECIAL-OCCASION.png"
import cheesecakeBanner from "../../Assets/Images/Carousel/BANNER-CHEESECAKE.png"
import customCakeBanner from "../../Assets/Images/Carousel/BANNER-CUSTOM-CAKES.png"
import fusionCakeBanner from "../../Assets/Images/Carousel/BANNER-FUSION-CAKES.png"
import hygieneCakeBanner from "../../Assets/Images/Carousel/BANNER-HYGINE-CAKES.png"
import fastDeliveryBanner from "../../Assets/Images/Carousel/BANNER-FAST-DELIVERY.png"
import themeCakeBanner from "../../Assets/Images/Carousel/BANNER-THEME-CAKES.png"
import "./home.css"

const carouselImages = [
    [christmasBanner, "Christmas cakes"],
    [specialOccasionBanner, "Special occasion cakes"],
    [cheesecakeBanner, "Cheesecakes"],
    [customCakeBanner, "Custom cakes"],
    [fusionCakeBanner, "Fusion cakes"],
    [hygieneCakeBanner, "Fresh and hygienic cakes"],
    [fastDeliveryBanner, "Fast delivery"],
    [themeCakeBanner, "Theme cakes"]
]

const responsive = {
    desktop: { breakpoint: { max: 3000, min: 1024 }, items: 4 },
    tablet: { breakpoint: { max: 1024, min: 620 }, items: 3 },
    mobile: { breakpoint: { max: 620, min: 0 }, items: 1 }
}

const Home = () => {
    const [allCakes, setAllCakes] = useState([])
    const [birthdayCakes, setBirthdayCakes] = useState([])
    const [specialFusionCakes, setSpecialFusionCakes] = useState([])
    const [loading, setLoading] = useState(true)
    const [hasLoadError, setHasLoadError] = useState(false)
    const [loadAttempt, setLoadAttempt] = useState(0)
    const navigate = useNavigate()

    useEffect(() => {
        let isCurrent = true
        const loadList = request => Promise.resolve().then(request).then(data => {
            if (!Array.isArray(data)) throw new Error("Invalid cake list")
            return data
        })

        Promise.allSettled([
            loadList(() => CakeService.fetchAllCakes()),
            loadList(() => CakeService.fetchCakeByOccassions("BIRTHDAY")),
            loadList(() => CakeService.fetchCakeByFlavours("CUSTOM"))
        ]).then(results => {
            if (!isCurrent) return
            const setters = [setAllCakes, setBirthdayCakes, setSpecialFusionCakes]
            results.forEach((result, index) => {
                if (result.status === "fulfilled") setters[index](result.value)
            })
            setHasLoadError(results.some(result => result.status === "rejected"))
            setLoading(false)
        })

        return () => { isCurrent = false }
    }, [loadAttempt])

    const retryLoading = () => {
        setLoading(true)
        setHasLoadError(false)
        setLoadAttempt(attempt => attempt + 1)
    }

    const section = (eyebrow, title, cakes, className) => (
        <section className={`home-product-section ${className}`}>
            <div className="home-section-heading">
                <div>
                    <p>{eyebrow}</p>
                    <h2>{title}</h2>
                </div>
                <button type="button" onClick={() => navigate("/menu")}>Explore menu <span aria-hidden="true">→</span></button>
            </div>
            {cakes.length > 0 ? (
                <Carousel
                    responsive={responsive}
                    infinite
                    arrows
                    keyBoardControl
                    containerClass="home-cake-carousel"
                    itemClass="home-cake-carousel-item"
                >
                    {cakes.map((cake, index) => (
                        <HomeCakeCard
                            key={`${cake.id}-${index}`}
                            cake={cake}
                            index={index}
                            onView={() => navigate("/menu")}
                        />
                    ))}
                </Carousel>
            ) : (
                <p className="home-section-empty">Our latest {title.toLowerCase()} are being prepared.</p>
            )}
        </section>
    )

    return (
        <div className="main-home">
            <Header />

            <main>
                <section className="home-hero" aria-label="Featured cakes">
                    <div id="homeHeroCarousel" className="carousel slide carouselHome" data-bs-ride="carousel">
                        <div className="carousel-indicators">
                            {carouselImages.map(([, alt], index) => (
                                <button
                                    key={alt}
                                    type="button"
                                    data-bs-target="#homeHeroCarousel"
                                    data-bs-slide-to={index}
                                    className={index === 0 ? "active" : ""}
                                    aria-current={index === 0 ? "true" : undefined}
                                    aria-label={`Slide ${index + 1}`}
                                />
                            ))}
                        </div>
                        <div className="carousel-inner">
                            {carouselImages.map(([image, alt], index) => (
                                <div className={`carousel-item ${index === 0 ? "active" : ""}`} key={alt}>
                                    <img src={image} className="d-block w-100" alt={alt} />
                                </div>
                            ))}
                        </div>
                        <button className="carousel-control-prev" type="button" data-bs-target="#homeHeroCarousel" data-bs-slide="prev">
                            <span className="carousel-control-prev-icon" aria-hidden="true" />
                            <span className="visually-hidden">Previous</span>
                        </button>
                        <button className="carousel-control-next" type="button" data-bs-target="#homeHeroCarousel" data-bs-slide="next">
                            <span className="carousel-control-next-icon" aria-hidden="true" />
                            <span className="visually-hidden">Next</span>
                        </button>
                    </div>
                </section>

                <div className="cakesByOccassions">
                    {loading && <p className="home-load-status" role="status">Loading our latest cakes...</p>}
                    {hasLoadError && (
                        <div className="home-load-error" role="status">
                            <p>Some cake collections are temporarily unavailable.</p>
                            <button type="button" onClick={retryLoading}>Retry</button>
                        </div>
                    )}

                    {section("Little Joys favourites", "Our Best Sellers", allCakes, "best-sellers-section")}
                    {section("Made for the milestone", "Birthday Special Cakes", birthdayCakes, "birthday-section")}
                    {section("Unexpected favourites", "Special Fusion Cakes", specialFusionCakes, "fusion-section")}
                </div>
            </main>

            <Footer />
        </div>
    )
}

export default Home
