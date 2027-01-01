import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: [],
    totalAmount: 0
}

const addonCartSlice = createSlice({
    name: "addonCart",
    initialState,
    reducers: {
        addToAddons: (state, action) => {
            const itemInCart = state.items.find((addon) => addon.id === action.payload.id);
            if (itemInCart) {
                itemInCart.quantity++;
                itemInCart.price = action.payload.price * itemInCart.quantity
            } else {
                const { order, ...singleAddon } = action.payload
                state.items.push({
                    ...singleAddon,
                    quantity: 1,
                    initalPrice: action.payload.price
                })
            }
        },
        incrementAddonsQuantity: (state, action) => {
            const itemInCart = state.items.find((item) => item.id === action.payload.id)
            if (itemInCart) {
                itemInCart.quantity++;
                itemInCart.price = action.payload.price + itemInCart.initalPrice
            }
        },
        decrementAddonsQuantity: (state, action) => {
            const itemInCart = state.items.find((item) => item.id === action.payload.id)
            if (!itemInCart) return
            if (itemInCart.quantity === 1) {
                state.items = state.items.filter((item) => item.id !== action.payload.id)
            } else {
                itemInCart.quantity--;
                itemInCart.price = action.payload.price - itemInCart.initalPrice
            }
        },
        totalAddonAmount: (state, action) => {
            state.totalAmount = action.payload.reduce((sum, addon) => sum + addon.price, 0)
        },
        removeAddons: (state) => {
            state.items = []
            state.totalAmount = 0
        }
    }
})

export const addonCartReducer = addonCartSlice.reducer
export const {
    addToAddons,
    incrementAddonsQuantity,
    decrementAddonsQuantity,
    totalAddonAmount,
    removeAddons
} = addonCartSlice.actions
