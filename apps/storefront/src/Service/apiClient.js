import axios from "axios"

export const getApiErrorMessage = (error, fallbackMessage = "Something went wrong. Please try again.") => {
    if (typeof error?.response?.data === "string") return error.response.data
    if (error?.response?.data?.message) return error.response.data.message
    if (error?.message) return error.message
    return fallbackMessage
}

// Injected from Store.js after the store is created.
// Default returns null so apiClient works fine even before injection.
let getToken = () => null

export const setTokenGetter = (fn) => {
    getToken = typeof fn === "function" ? fn : () => null
}

const apiClient = axios.create({
    timeout: 15000
})

apiClient.interceptors.request.use(
    (config) => {
        const token = getToken()
        if (token) {
            config.headers = config.headers || {}
            config.headers.Authorization = `Bearer ${token}`
        }

        return config
    },
    (error) => Promise.reject(error)
)

apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        error.userMessage = getApiErrorMessage(error)
        return Promise.reject(error)
    }
)

export default apiClient