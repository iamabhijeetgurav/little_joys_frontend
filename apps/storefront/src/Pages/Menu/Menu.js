import { useSelector } from "react-redux"
import Header from "../../Components/Header/Header"
import AllCakes from "../Cake/AllCakes"
import CakesByCategories from "../Cake/CakesByCategories"
import CakesByFlavours from "../Cake/CakesByFlavours"
import CakesByOccassion from "../Cake/CakesByOccassion"
import CartView from "../Cart/CartView"
import FilterMenu from "../FilterMenu/FilterMenu"
import Footer from "../../Components/Footer/Footer"
import './menu.css'
import { useNavigate } from "react-router-dom"
import AddOns from "../AddOns/AddOns"


const Menu = () => {
    const cakes = useSelector((state) => state.cakeCart.items)
    const addons = useSelector((state) => state.addonCart.items)
    const viewToRender = useSelector((state) => state.menuFilter.viewToRender)
    const finalAmount = [...cakes, ...addons].reduce((sum, item) => sum + Number(item.price), 0)
    const navigate = useNavigate()

    return (
        <div className="main-menu menu-redesign">
            <Header />

            <main className="menu-page">
                <div className="menu-page-heading">
                    <div>
                        <p className="menu-eyebrow">Freshly baked for your moment</p>
                        <h1>Find your perfect cake</h1>
                    </div>
                </div>

                <div className="menu-layout">
                    <aside className="menu-sidebar">
                        <FilterMenu />
                    </aside>

                    <section className="menu-products" aria-label="Cakes">
                        <div className="cakes-info-data">
                            {viewToRender === "allcakes" && <AllCakes />}
                            {viewToRender === "flavour" && <CakesByFlavours />}
                            {viewToRender === "category" && <CakesByCategories />}
                            {viewToRender === "occassion" && <CakesByOccassion />}
                        </div>
                    </section>

                    <aside className="menu-order">
                        <div className="menu-order-title">
                            <h2>Your celebration</h2>
                            <span>{cakes.length + addons.length} items</span>
                        </div>
                        <div className="cart-view">
                            <CartView />
                        </div>
                        <div className="addon-view">
                            <AddOns />
                        </div>
                        <div className="checkout">
                            <div className="item-total-price">
                                <div className="title"><p>ITEM TOTAL</p></div>
                                <div className="price">₹ {finalAmount.toFixed(2)}</div>
                            </div>
                            <button type="button" className="checkout-button" onClick={() => navigate('/cart')}>
                                Checkout
                            </button>
                        </div>
                    </aside>
                </div>
            </main>

            <Footer />
        </div>
    )
}

export default Menu
