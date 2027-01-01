import { cakeCartReducer, addToCakes, incrementCakeQuantity, decrementCakeQuantity, removeCakes } from './CakeCartSlice'
import {
    addonCartReducer,
    addToAddons,
    incrementAddonsQuantity,
    removeAddons,
    decrementAddonsQuantity
} from './AddonCartSlice'

const cake = { id: 1, cakeName: 'Black Forest', price: 500, order: [{ id: 9 }] }
const addon = { id: 7, name: 'Candles', price: 50 }

describe('cake cart', () => {
    test('adds a cake with quantity 1, drops the order field and leaves the payload untouched', () => {
        const state = cakeCartReducer(undefined, addToCakes(cake))
        expect(state.items).toHaveLength(1)
        expect(state.items[0]).toMatchObject({ id: 1, quantity: 1, price: 500 })
        expect(state.items[0].order).toBeUndefined()
        expect(cake.order).toBeDefined()
    })

    test('increment and decrement keep the line total consistent and remove the line at zero', () => {
        let state = cakeCartReducer(undefined, addToCakes(cake))
        state = cakeCartReducer(state, incrementCakeQuantity(state.items[0]))
        expect(state.items[0]).toMatchObject({ quantity: 2, price: 1000 })
        state = cakeCartReducer(state, decrementCakeQuantity(state.items[0]))
        expect(state.items[0]).toMatchObject({ quantity: 1, price: 500 })
        state = cakeCartReducer(state, decrementCakeQuantity(state.items[0]))
        expect(state.items).toHaveLength(0)
    })

    test('decrementing a cake that is not in the cart does not throw', () => {
        const state = cakeCartReducer(undefined, addToCakes(cake))
        expect(() => cakeCartReducer(state, decrementCakeQuantity({ id: 999, price: 10 }))).not.toThrow()
    })

    test('removeCakes empties the cart', () => {
        let state = cakeCartReducer(undefined, addToCakes(cake))
        state = cakeCartReducer(state, removeCakes())
        expect(state).toEqual({ items: [], totalAmount: 0 })
    })
})

describe('add-on cart', () => {
    test('increments an add-on and keeps its line total consistent', () => {
        let state = addonCartReducer(undefined, addToAddons(addon))
        state = addonCartReducer(state, incrementAddonsQuantity(state.items[0]))

        expect(state.items[0]).toMatchObject({ quantity: 2, price: 100 })
    })

    test('removeAddons clears add-ons so they are not charged on the next order', () => {
        let state = addonCartReducer(undefined, addToAddons(addon))
        expect(state.items).toHaveLength(1)
        state = addonCartReducer(state, removeAddons())
        expect(state).toEqual({ items: [], totalAmount: 0 })
    })

    test('decrementing an add-on that is not in the cart does not throw', () => {
        expect(() => addonCartReducer(undefined, decrementAddonsQuantity({ id: 999, price: 10 }))).not.toThrow()
    })
})
