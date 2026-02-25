import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        cartItems: [],
        isCartOpen: false
    },
    reducers: {
        addToCart: (state, action) => {
            const existing = state.cartItems.find((item) => item.id === action.payload.id)
            if (existing) {
                existing.quantity += 1
            }
            else {
                state.cartItems.push({ ...action.payload, quantity: 1 })
            }
            state.isCartOpen = true; // Auto-open cart on add
        },
        removeFromCart: (state, action) => {
            state.cartItems = state.cartItems.filter((item) => item.id !== action.payload)
        },
        updateQuantity: (state, action) => {
            const { id, amount } = action.payload;
            const item = state.cartItems.find((i) => i.id === id);
            if (item) {
                item.quantity += amount;
                if (item.quantity <= 0) {
                    state.cartItems = state.cartItems.filter((i) => i.id !== id);
                }
            }
        },
        clearCart: (state) => {
            state.cartItems = []
        },
        toggleCart: (state) => {
            state.isCartOpen = !state.isCartOpen;
        }
    }
})

export const { addToCart, removeFromCart, updateQuantity, clearCart, toggleCart } = cartSlice.actions
export default cartSlice.reducer;