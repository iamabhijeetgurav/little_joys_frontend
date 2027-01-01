import apiClient from "../apiClient"

class OrderService {
    getMyOrders = () => {
        return apiClient.get(process.env.REACT_APP_BASE_API_URL_ORDER + '/my').then(response => response.data)
    }

    addOrder = (orderBody, config={}) => {
        const addOrderURL = process.env.REACT_APP_BASE_API_URL_ORDER + "/"
        return apiClient.post(addOrderURL, orderBody, config).then(response => response.data)
    }

    getAllOrders = () => {
        const getAllOrdersURL = process.env.REACT_APP_BASE_API_URL_ORDER + "/allOrders"
        return apiClient.get(getAllOrdersURL).then(response => response.data)
    }

    getAllOrdersByName = (name) => {
        const getAllOrdersByNameURL = process.env.REACT_APP_BASE_API_URL_ORDER + "/ordersbyUser/" + name
        return apiClient.get(getAllOrdersByNameURL).then(response => response.data)
    }
}

export default new OrderService()
