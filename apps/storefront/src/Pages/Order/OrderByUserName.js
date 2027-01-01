import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import OrderService from "../../Service/OrderService/OrderService"
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import './order.css'

// NOTE: orders are still looked up by user name through the existing endpoint.
// This is replaced by a token-based "my orders" endpoint in the orders step.

const formatOrderDate = (order) => {
    const raw = order.orderDate || order.createdAt || order.orderedAt
    if (!raw) return '-'
    const date = new Date(raw)
    return Number.isNaN(date.getTime()) ? '-' : date.toLocaleDateString('en-IN')
}

const OrderByUserName = () => {

    const user = useSelector((state) => state.user.user)
    const userName = user && user.name

    const [orders, setOrders] = useState([])
    const [expandedOrderId, setExpandedOrderId] = useState(null)

    const toggleDropdown = (orderId) => {
        setExpandedOrderId(expandedOrderId === orderId ? null : orderId)
    }

    useEffect(() => {
        if (!userName) return
        let isCurrent = true

        OrderService.getAllOrdersByName(userName).then(data => {
            if (isCurrent) {
                setOrders(Array.isArray(data) ? data : [])
            }
        })

        return () => {
            isCurrent = false
        }
    }, [userName])

    if (!userName) {
        return (
            <div className="orders-list">
                <h4>My Orders</h4>
                <p>Please sign in to see your orders.</p>
            </div>
        )
    }

    return (
        <div className="orders-list">
            <h4>My Orders</h4>
            {orders.length === 0 && <p>You have not placed any orders yet.</p>}
            {
                orders.map((order) => {
                    return (
                        <div className="my-orders" key={order.id}>
                            <div className="row">
                                <div className="col-1">
                                    <div className="drop-down-button" onClick={() => toggleDropdown(order.id)}>
                                        {expandedOrderId === order.id ? <ArrowDropUpIcon /> : <ArrowDropDownIcon />}
                                    </div>
                                </div>
                                <div className="col-3">
                                    <div className="ordered-date">
                                        {formatOrderDate(order)}
                                    </div>
                                </div>
                                <div className="col-3">
                                    <div className="ordered-id">
                                        {order.id}
                                    </div>
                                </div>
                                <div className="col-3">
                                    <div className="order-status">
                                        {order.status || 'Placed'}
                                    </div>
                                </div>
                                <div className="col-2">
                                    <div className="order-price">
                                        ₹ {order.totalCost}
                                    </div>
                                </div>
                            </div>
                            {
                                expandedOrderId === order.id && (
                                    <div className="full-order-info">
                                        {order.messageOnCake}
                                    </div>
                                )
                            }
                        </div>
                    )
                })
            }
        </div>
    )
}

export default OrderByUserName
