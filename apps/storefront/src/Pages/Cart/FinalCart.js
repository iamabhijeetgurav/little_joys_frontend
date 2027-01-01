import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Header from '../../Components/Header/Header'
import Footer from '../../Components/Footer/Footer'
import CheckForSignin from '../../Components/SignIn/CheckForSignin'
import CartView from './CartView'
import Order from '../Order/Order'
import { calculateOrderEstimate } from '../../Utils/orderEstimate'
import emptyCartImage from '../../Assets/Images/Cakes/empty-cart.png'
import './finalCart.css'

const FinalCart = () => {
    const cakes = useSelector(state => state.cakeCart.items)
    const addons = useSelector(state => state.addonCart.items)
    const isAuthenticated = useSelector(state => state.user.isAuthenticated)
    const navigate = useNavigate()
    const estimate = calculateOrderEstimate(cakes, addons)

    return (
        <div className="final-cart-page">
            <div className="header"><Header /></div>
            <main className="final-cart-main">
                <div className="final-cart-heading">
                    <div>
                        <p>Almost celebration-ready</p>
                        <h1>Your cart</h1>
                    </div>
                </div>
                <div className="final-cart">
                    {cakes.length === 0 ? (
                        <div className="final-cart-empty">
                            <div className="empty-cart-img">
                                <img src={emptyCartImage} alt="Empty cart" />
                            </div>
                            <p>Your cart is empty. Add cakes to continue.</p>
                            <button className="btn order-now" onClick={() => navigate('/menu')}>Browse cakes</button>
                        </div>
                    ) : (
                        <div className="final-cart-layout">
                            <section className="final-cart-summary">
                                <CartView />
                                <div className="final-cart-details">
                                    <p><span>Items</span><span>₹ {estimate.itemsTotal.toFixed(2)}</span></p>
                                    <p><span>Delivery</span><span>₹ {estimate.shipping.toFixed(2)}</span></p>
                                    <strong><span>Estimated total</span><span>₹ {estimate.total.toFixed(2)}</span></strong>
                                </div>
                            </section>
                            <aside className="final-cart-checkout">
                                {isAuthenticated ? <Order /> : <div className="signin-tab"><CheckForSignin /></div>}
                            </aside>
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default FinalCart
