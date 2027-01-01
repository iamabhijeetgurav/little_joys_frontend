import './footer.css'
import cakeLogo from '../../Assets/Images/Logos/CakeLogo.png'
import { Link, useNavigate } from 'react-router-dom'
import gmailLogo from '../../Assets/Images/Logos/gmail.png'
import whatsappLogo from '../../Assets/Images/Logos/whatsapp.png'
import googleMapsLogo from '../../Assets/Images/Logos/googleMaps.png'
import shopConfig from '../../config/shopConfig'
import { useDispatch } from 'react-redux'
import { changeMenuView, changeSelectedMenuValue } from '../../Redux/Features/MenuFilterSlice'

const Footer = () => {

    const navigate = useNavigate()
    const dispatch = useDispatch()

    const openMenuFilter = (viewToRender, selectedValue) => {
        dispatch(changeSelectedMenuValue(selectedValue))
        dispatch(changeMenuView(viewToRender))
        navigate('/menu')
    }

    const copyrightYear = () => {
        return new Date().getFullYear()
    }

    return (
        <div className="footer-main">
            <div className="row">
                <div className="col">
                    <div className="row">
                        <div className="col-6 ">
                            <img src={cakeLogo} alt='cake-logo' style={{ marginTop: "2%", marginLeft: "4%" }} />
                        </div>
                        <div className="col-6 align-self-center">
                            <h3 style={{ fontSize: "1.2rem" }}>Freshly Baked...</h3>
                            <h2 style={{ fontSize: "1.5rem" }}>Hand Decorated</h2>
                            <h1 className='fancy-text' >CAKES!!!</h1>
                        </div>
                    </div>
                </div>
                <div className="col">
                    <div className="row">
                        <div className="col top-categories">
                            <div className="top-categories-title">
                                Top Categories
                            </div>
                            <div className="top-categories-list">
                                <span onClick={() => openMenuFilter('flavour', 'Chocolate')}>Chocolate</span>
                                <span onClick={() => openMenuFilter('occassion', 'Special days')}>Special Days Cakes</span>
                                <span onClick={() => openMenuFilter('category', 'Egg')}>Egg Cakes</span>
                                <span onClick={() => openMenuFilter('category', 'Eggless')}>Eggless Cakes</span>
                                <span onClick={() => openMenuFilter('occassion', 'Anniversaries')}>Anniversary Cakes</span>
                                <span onClick={() => openMenuFilter('occassion', 'Valentine specials')}>Valentine Special Cakes</span>
                                <span onClick={() => openMenuFilter('flavour', 'Cheesecake')}>Cheesecake</span>
                            </div>
                        </div>
                        <div className="col information">
                            <div className="information-title">
                                Information
                            </div>
                            <div className="information-content">
                                <span><Link to='/about-us'>AboutUs</Link></span>
                                <span><Link to='/privacy-policy'>PrivacyPolicy</Link></span>
                                <span><Link to='/refund-policy'>Refund Policy</Link></span>
                                <span><Link to='/terms-of-use'>Terms of use</Link></span>
                            </div>
                        </div>
                    </div>
                    <div className="row footer-copyright">
                        <span>
                            © {copyrightYear()}, {shopConfig.name}
                        </span>
                    </div>
                </div>
                <div className="col">
                    {/* locations n all */}
                    <div className="row locations">
                        {shopConfig.serviceAreas.length > 0 && (
                            <div className="col-sm-4 locations-title">
                                Location
                                <div className="locations-list">
                                    {shopConfig.serviceAreas.map((area) => (
                                        <span key={area}>{area}</span>
                                    ))}
                                </div>
                            </div>
                        )}
                        <div className="col align-self-center socials">
                            {shopConfig.phone && (
                                <div className="row whatsapp-icon">
                                    <span>
                                        <img src={whatsappLogo} width={30} alt='WhatsApp' />
                                        &nbsp;
                                        <a href={`https://wa.me/${shopConfig.phone}`} target='_blank' rel='noreferrer'>WhatsApp Us</a>
                                    </span>
                                </div>
                            )}
                            {shopConfig.email && (
                                <div className="row email-address">
                                    <span>
                                        <img src={gmailLogo} width={30} alt='Email' />
                                        &nbsp;
                                        <a href={`mailto:${shopConfig.email}`}>{shopConfig.email}</a>
                                    </span>
                                </div>
                            )}

                        </div>
                    </div>
                    <div className="row">
                        <div className="col-sm-1 location-logo">
                            <img src={googleMapsLogo} width={30} alt='google-maps-logo' />
                        </div>
                        <div className="col location-address">
                            <span>
                                {shopConfig.address}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Footer
