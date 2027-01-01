// Match the order service defaults. The server calculates the final amount.
const SHIPPING_FEE = 50
const FREE_SHIPPING_FROM = 1000

export const calculateOrderEstimate = (cakes, addons) => {
    const itemsTotal = Math.round([...cakes, ...addons].reduce((sum, item) => sum + Number(item.price), 0) * 100) / 100
    const shipping = itemsTotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE
    return { itemsTotal, shipping, total: Math.round((itemsTotal + shipping) * 100) / 100 }
}
