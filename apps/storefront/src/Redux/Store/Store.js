import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { cartReducer } from "../Features/CartSlice";
import { initialUserState, userReducer } from "../Features/UserSlice";
import { menuFilterReducer } from "../Features/MenuFilterSlice";
import { cakeCartReducer } from "../Features/CakeCartSlice";
import { addonCartReducer } from "../Features/AddonCartSlice";
import { setTokenGetter } from "../../Service/apiClient"

const AUTH_STORAGE_KEY = 'littlejoys.auth'
const LEGACY_AUTH_STORAGE_KEYS = ['user', 'userName', 'userToken', 'isAuthenticated']

const clearLegacyAuthStorage = () => {
    LEGACY_AUTH_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key))
}

const rootReducer = combineReducers({
    cart: cartReducer,
    cakeCart: cakeCartReducer,
    addonCart: addonCartReducer,
    menuFilter: menuFilterReducer,
    user: userReducer
})

const loadPersistedUserState = () => {
    try {
        clearLegacyAuthStorage()
        const persistedAuth = JSON.parse(localStorage.getItem(AUTH_STORAGE_KEY) || 'null')
        if (!persistedAuth || !persistedAuth.isAuthenticated) return initialUserState

        return {
            ...initialUserState,
            user: persistedAuth.user || null,
            userToken: persistedAuth.userToken || null,
            isAuthenticated: Boolean(persistedAuth.user && persistedAuth.userToken),
        }
    } catch {
        return initialUserState
    }
}

export const store = configureStore({
    reducer: rootReducer,
    preloadedState: {
        user: loadPersistedUserState()
    }
})

setTokenGetter(() => store.getState().user.userToken) 

store.subscribe(() => {
    const { user, userToken, isAuthenticated } = store.getState().user

    try {
        if (!isAuthenticated) {
            localStorage.removeItem(AUTH_STORAGE_KEY)
            return
        }

        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({
            user,
            userToken,
            isAuthenticated
        }))
    } catch {
        // Authentication remains available in Redux if browser storage is unavailable.
    }
})

