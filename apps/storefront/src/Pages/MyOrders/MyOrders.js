import { useEffect, useState } from 'react'
import Header from '../../Components/Header/Header'
import Footer from '../../Components/Footer/Footer'
import OrderService from '../../Service/OrderService/OrderService'
import './myOrders.css'

const rupees = value => `₹ ${Number(value || 0).toFixed(2)}`
const date = value => value ? new Date(value.length === 10 ? `${value}T12:00:00` : value).toLocaleDateString('en-IN') : '—'
const statusLabel = value => (value || '').replaceAll('_', ' ')

const MyOrders = () => {
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)
    const [attempt, setAttempt] = useState(0)

    useEffect(() => {
        let current = true
        OrderService.getMyOrders().then(data => {
            if (!Array.isArray(data)) throw new Error('Invalid order list')
            if (current) setOrders(data)
        }).catch(() => {
            if (current) setError(true)
        }).finally(() => {
            if (current) setLoading(false)
        })
        return () => { current = false }
    }, [attempt])

    const retry = () => {
        setLoading(true)
        setError(false)
        setAttempt(value => value + 1)
    }

    return (
        <>
            <Header />
            <main className="my-orders-page">
                <h1>My Orders</h1>
                {loading ? <p role="status">Loading orders...</p> : error ? (
                    <div role="status"><p>Orders are temporarily unavailable.</p><button onClick={retry}>Retry</button></div>
                ) : orders.length === 0 ? <p>You haven’t placed any orders yet.</p> : orders.map(order => (
                    <article className="my-order-card" key={order.id}>
                        <header><strong>Order #{order.id}</strong><span className="order-status-badge">{statusLabel(order.status) || 'Status unavailable'}</span></header>
                        <p>Placed {date(order.createdAt)} · Delivery {date(order.deliveryDate)}</p>
                        <ul>{(order.items || []).map((item, index) => (
                            <li key={`${item.type}-${item.productId}-${index}`}>
                                <span>{item.productName}{item.weightKg != null ? ` · ${item.weightKg} kg` : ''} × {item.quantity}</span>
                                <span>{rupees(item.lineTotal)}</span>
                            </li>
                        ))}</ul>
                        <dl className="order-delivery-details">
                            <div><dt>Delivery address</dt><dd>{order.address || 'Not available'}</dd></div>
                            <div><dt>Message on cake</dt><dd>{order.messageOnCake?.trim() || 'No message added'}</dd></div>
                        </dl>
                        <p>Delivery charge {rupees(order.shippingCost)}</p>
                        <strong>Total {rupees(order.totalCost)}</strong>
                    </article>
                ))}
            </main>
            <Footer />
        </>
    )
}

export default MyOrders
