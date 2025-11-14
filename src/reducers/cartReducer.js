import { ADD_TO_CART, DELETE_PRODUCT, REMOVE_ALL_PRODUCTS } from "../types";

const initialState = [];

const cartReducer = (state = initialState, action) => {
    switch (action.type) {
        case ADD_TO_CART:
            return [...state, action.payload]
        case DELETE_PRODUCT:
            return state.filter((product) => product.id !== action.payload)
        case REMOVE_ALL_PRODUCTS: {
            return state = []
        }
        default:
            return state;
    }
}

export default cartReducer;