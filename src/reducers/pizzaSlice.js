import { createSlice } from '@reduxjs/toolkit'

const pizzaSlice = createSlice({
    name: 'pizza',
    initialState: {
        pizzas: []
    },
    reducers: {
        renderPizzas: (state, action) => {
            state.pizzas = action.payload
        }
    }
})

export const {renderPizzas} = pizzaSlice.actions;
export default pizzaSlice.reducer;