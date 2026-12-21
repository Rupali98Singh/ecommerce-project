const CART_KEY = 'shoppy_cart'

export const getCart = () => {
    try {
        const raw = localStorage.getItem(CART_KEY)
        return raw ? JSON.parse(raw) : []
    } catch {
        return []
    }
}

export const saveCart = (cart) => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
    window.dispatchEvent(new Event('cartUpdated'))
}

export const addToCart = (product, qty = 1) => {
    const cart = getCart()
    const existingIndex = cart.findIndex((item) => item._id === product._id)
    if (existingIndex > -1) {
        cart[existingIndex].quantity += qty
    } else {
        cart.push({
            _id: product._id,
            productName: product.productName,
            productPrice: Number(product.productPrice) || 0,
            productImage: product.productImage?.[0]?.image || '',
            categoryName: product.productCategory?.categoryName || '',
            quantity: qty
        })
    }
    saveCart(cart)
    return cart
}

export const updateCartQuantity = (productId, delta) => {
    const cart = getCart()
        .map((item) =>
            item._id === productId
                ? { ...item, quantity: item.quantity + delta }
                : item
        )
        .filter((item) => item.quantity > 0)
    saveCart(cart)
    return cart
}

export const removeFromCart = (productId) => {
    const cart = getCart().filter((item) => item._id !== productId)
    saveCart(cart)
    return cart
}

export const clearCart = () => {
    saveCart([])
}

export const getCartCount = () => {
    return getCart().reduce((sum, item) => sum + (item.quantity || 1), 0)
}
