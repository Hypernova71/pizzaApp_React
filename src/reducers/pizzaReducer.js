import { RENDER_PIZZAS } from "../types";

const initialState = {
    pizzas: []
}



const pizzaReducer = (state = initialState, action) => {
    switch (action.type) {
        case RENDER_PIZZAS:
            return { ...state, pizzas: [...action.payload] }
        default:
            return state;
    }
}

export default pizzaReducer;