// Original Menu implementation kept as a rollback reference.
// Restore this file to Menu.js and menu.original.backup.css to menu.css if needed.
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
        <div className="main-menu">
            <div className="Header">
                <Header />
                <br /><br /><br /><br />
            </div>
            <div className="container-fluid">
                <div className="row">
                    <div className="col-2"><FilterMenu /></div>
                    <div className="col-6">
                        <div className="cakes-info-data">
                            {viewToRender === "allcakes" && <AllCakes />}
                            {viewToRender === "flavour" && <CakesByFlavours />}
                            {viewToRender === "category" && <CakesByCategories />}
                            {viewToRender === "occassion" && <CakesByOccassion />}
                        </div>
                    </div>
                    <div className="col-4 fixed">
                        <div className="cart-view"><CartView /></div>
                        <div className="addon-view"><AddOns /></div>
                        <div className="checkout">
                            <div className="item-total-price">
                                <div className="title"><p>ITEM TOTAL</p></div>
                                <div className="price">₹ {finalAmount.toFixed(2)}</div>
                            </div>
                            <div className="checkout-button" onClick={() => navigate('/cart')}>Checkout</div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="footer">
                <footer><Footer /></footer>
            </div>
        </div>
    )
}

export default Menu
