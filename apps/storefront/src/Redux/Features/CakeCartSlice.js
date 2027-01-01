import { createSlice } from '@reduxjs/toolkit'

const initialState = { items: [], totalAmount: 0 }

export const cakeCartKey = cake => `${cake.id}:${cake.weightKg ?? 1}`
const linePrice = (pricePerKg, weightKg, quantity) =>
    Math.round((pricePerKg * weightKg * quantity + Number.EPSILON) * 100) / 100

const cakeCartSlice = createSlice({
    name: 'cakeCart',
    initialState,
    reducers: {
        addToCakes: (state, action) => {
            const cake = action.payload
            const weightKg = cake.weightKg ?? 1
            const key = cakeCartKey({ ...cake, weightKg })
            const existing = state.items.find(item => cakeCartKey(item) === key)
            if (existing) {
                if (existing.quantity >= 20) return
                existing.quantity++
                existing.price = linePrice(existing.pricePerKg, weightKg, existing.quantity)
            } else {
                const { order, ...item } = cake
                const pricePerKg = Number(cake.price)
                state.items.push({ ...item, weightKg, pricePerKg, quantity: 1, price: linePrice(pricePerKg, weightKg, 1) })
            }
        },
        incrementCakeQuantity: (state, action) => {
            const item = state.items.find(cake => cakeCartKey(cake) === cakeCartKey(action.payload))
            if (!item || item.quantity >= 20) return
            item.quantity++
            item.price = linePrice(item.pricePerKg, item.weightKg, item.quantity)
        },
        decrementCakeQuantity: (state, action) => {
            const key = cakeCartKey(action.payload)
            const item = state.items.find(cake => cakeCartKey(cake) === key)
            if (!item) return
            if (item.quantity === 1) {
                state.items = state.items.filter(cake => cakeCartKey(cake) !== key)
            } else {
                item.quantity--
                item.price = linePrice(item.pricePerKg, item.weightKg, item.quantity)
            }
        },
        totalCakeAmount: (state, action) => {
            state.totalAmount = action.payload.reduce((sum, cake) => sum + cake.price, 0)
        },
        removeCakes: state => {
            state.items = []
            state.totalAmount = 0
        }
    }
})

export const cakeCartReducer = cakeCartSlice.reducer
export const { addToCakes, incrementCakeQuantity, decrementCakeQuantity, totalCakeAmount, removeCakes } = cakeCartSlice.actions
