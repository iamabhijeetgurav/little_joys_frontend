import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import OrderService from '../../Service/OrderService/OrderService'
import { getApiErrorMessage } from '../../Service/apiClient'
import { removeCakes } from '../../Redux/Features/CakeCartSlice'
import { removeAddons } from '../../Redux/Features/AddonCartSlice'
import { initializeCart } from '../../Redux/Features/CartSlice'
import './order.css'

const earliestDelivery = () => {
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date()).map(part => [part.type, part.value]))
    return new Date(Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day) + 1))
        .toISOString().slice(0, 10)
}

const Order = () => {
    const cakes = useSelector(state => state.cakeCart.items)
    const addons = useSelector(state => state.addonCart.items)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [messageOnCake, setMessageOnCake] = useState('')
    const [address, setAddress] = useState('')
    const [contactPhone, setContactPhone] = useState('')
    const [deliveryDate, setDeliveryDate] = useState('')
    const [placing, setPlacing] = useState(false)

    const placeOrder = async event => {
        event.preventDefault()
        if (placing || !cakes.length) return
        setPlacing(true)
        try {
            await OrderService.addOrder({
                cakes: cakes.map(cake => ({ cakeId: cake.id, weightKg: cake.weightKg, quantity: cake.quantity })),
                addOns: addons.map(addon => ({ addOnId: addon.id, quantity: addon.quantity })),
                messageOnCake, address, contactPhone, deliveryDate
            },
                {
                    headers: { 'Idempotency-Key': crypto.randomUUID() }
                })
            dispatch(removeCakes())
            dispatch(removeAddons())
            dispatch(initializeCart())
            toast.success('Order placed successfully')
            navigate('/my-orders')
        } catch (error) {
            toast.error(getApiErrorMessage(error, 'Unable to place order. Please try again.'))
        } finally {
            setPlacing(false)
        }
    }

    return (
        <form className="order-main" onSubmit={placeOrder}>
            <div className="checkout-form-heading">
                <h2>Delivery details</h2>
                <p>Tell us where and when to deliver your cake.</p>
            </div>
            <div className="mb-3">
                <label htmlFor="cake-message">Message on cake (optional)</label>
                <input id="cake-message" className="form-control" maxLength={100} value={messageOnCake}
                    onChange={event => setMessageOnCake(event.target.value)} />
            </div>
            <div className="mb-3">
                <label htmlFor="delivery-address">Delivery address</label>
                <textarea id="delivery-address" className="form-control" required maxLength={500} value={address}
                    onChange={event => setAddress(event.target.value)} />
            </div>
            <div className="mb-3">
                <label htmlFor="contact-phone">Contact phone</label>
                <input id="contact-phone" className="form-control" type="tel" inputMode="numeric" required
                    pattern="[0-9]{10}" maxLength={10} value={contactPhone}
                    onChange={event => setContactPhone(event.target.value)} />
            </div>
            <div className="mb-3">
                <label htmlFor="delivery-date">Delivery date</label>
                <input id="delivery-date" className="form-control" type="date" required min={earliestDelivery()}
                    value={deliveryDate} onChange={event => setDeliveryDate(event.target.value)} />
            </div>
            <button className="place-order-button" type="submit" disabled={placing || !cakes.length}>
                {placing ? 'Placing order...' : 'Place order'}
            </button>
        </form>
    )
}

export default Order
