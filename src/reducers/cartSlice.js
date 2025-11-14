import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: 'cart',
    initialState: [],
    reducers: {
        addToCard: (state, action) => {
            state.push(action.payload)
        },
        removeFromCart: (state, action) => {
            return state.filter((product) => product.id !== action.payload)
        },
        clearCart: () => {
            return []
        }
    }
})

export const { addToCard, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;