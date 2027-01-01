import { useDispatch, useSelector } from "react-redux"
import { cakeCartKey, incrementCakeQuantity, decrementCakeQuantity } from '../../Redux/Features/CakeCartSlice'
import { incrementAddonsQuantity, decrementAddonsQuantity } from '../../Redux/Features/AddonCartSlice'
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import nonVegIcon from '../../Assets/Icons/non-veg.png'
import vegIcon from '../../Assets/Icons/veg.png'
import emptyCartImage from '../../Assets/Images/Cart/emptyCart.png'
import './cartview.css'

const CartView = () => {

    const cakes = useSelector((state) => state.cakeCart.items)
    const addons = useSelector((state) => state.addonCart.items)
    const dispatch = useDispatch()

    return (
        <div className="cart-view">
            <div className="shopping-cart-title">
                <p>Shopping Cart</p>
            </div>
            <div className="cakes-list" style={{ marginTop: "15px", marginBottom: "10px" }}>
                {cakes.length !== 0 ? cakes.map((cake) => {
                    return (
                        <div className="menu-items" key={cakeCartKey(cake)} style={{ cursor: "pointer" }}>
                            <div className="row">
                                <div className="col-6" >
                                    <div className="cakecard-name" style={{ fontWeight: "bold", textAlign: "center" }}>
                                        <span>{cake.cakeName}</span>
                                        <div className="cake-egg-tag" >
                                            {cake.category === "EGG" ?
                                                <img src={nonVegIcon} alt="Non-vegetarian" style={{ height: "25px", width: "25px" }} />
                                                :
                                                <img src={vegIcon} alt="Vegetarian" style={{ height: "25px", width: "25px" }} />
                                            }
                                            <span style={{ fontWeight: "bold" }}>{cake.weightKg} kg</span>
                                        </div>

                                    </div>
                                </div>
                                <div className="col-3">
                                    <div className="incr-decr-quantity" style={{ display: "flex", justifyContent: "space-between" }}>
                                        <div className="incrementButton" onClick={() => {
                                            dispatch(incrementCakeQuantity(cake))
                                        }}>
                                            <AddCircleOutlineIcon />
                                        </div>
                                        <div className="quantity-value" style={{ fontWeight: "bold" }}>
                                            <p>{cake.quantity}</p>
                                        </div>
                                        <div className="decrementButton" onClick={() => {
                                            dispatch(decrementCakeQuantity(cake))
                                        }}>
                                            <RemoveCircleOutlineIcon />
                                        </div>
                                    </div>
                                </div>
                                <div className="col-3">
                                    <div className="cake-price" style={{ color: "#CE5959", fontSize: "17px", fontWeight: "bolder", textAlign: "right", paddingRight: "5px" }}>
                                        <p>₹ {cake.price}</p>
                                    </div>
                                </div>
                            </div>



                        </div>
                    )
                }) :
                    <div className="empty-cart" style={{ textAlign: "center" }}>
                        <img src={emptyCartImage} alt="emptyCartIamge" />
                        <p>Delicious cakes are waiting.... </p>
                    </div>}
            </div>
            <div className="addons-list">
                {addons && addons.map((addon) => {
                    return (
                        <div className="addon-cart-items" key={addon.id}>
                            <div className="row">
                                <div className="col-6" style={{}}>
                                    <div className="addon-name" style={{ fontWeight: "bold" }}>
                                        {addon.name}
                                    </div>
                                </div>
                                <div className="col-4" >
                                    <div className="incr-decr-quantity" style={{ display: "flex", justifyContent: "space-evenly" }}>
                                        <div className="incrementButton" onClick={() => {
                                            dispatch(incrementAddonsQuantity(addon))
                                        }}>
                                            <AddCircleOutlineIcon />
                                        </div>
                                        <div className="quantity-value" style={{ fontWeight: "bold" }}>
                                            <p>{addon.quantity}</p>
                                        </div>
                                        <div className="decrementButton" onClick={() => {
                                            dispatch(decrementAddonsQuantity(addon))
                                        }}>
                                            <RemoveCircleOutlineIcon />
                                        </div>
                                    </div>
                                </div>
                                <div className="col-2">
                                    <div className="addon-price" style={{ color: "#CE5959", fontSize: "17px", fontWeight: "bolder", justifyContent:"right"}}>
                                        <p>₹ {addon.price}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div >
    )
}

export default CartView
