import { render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import App from './App'
import { vi } from 'vitest'
import { userReducer } from './Redux/Features/UserSlice'
import { cakeCartReducer } from './Redux/Features/CakeCartSlice'
import { addonCartReducer } from './Redux/Features/AddonCartSlice'
import { cartReducer } from './Redux/Features/CartSlice'
import { menuFilterReducer } from './Redux/Features/MenuFilterSlice'

vi.mock('./Service/CakeService/CakeService', () => ({
    __esModule: true,
    default: {
        fetchAllCakes: vi.fn().mockResolvedValue([]),
        fetchCakeByOccassions: vi.fn().mockResolvedValue([]),
        fetchCakeByFlavours: vi.fn().mockResolvedValue([])
    }
}))

test('renders the storefront home page', () => {
    const testStore = configureStore({
        reducer: {
            cart: cartReducer,
            cakeCart: cakeCartReducer,
            addonCart: addonCartReducer,
            menuFilter: menuFilterReducer,
            user: userReducer
        }
    })

    render(
        <Provider store={testStore}>
            <App />
        </Provider>
    )

    expect(screen.getByAltText('Christmas cakes')).toBeInTheDocument()
})
