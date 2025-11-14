import { combineReducers } from "redux";
import cartReducer from "./cartReducer";
import pizzaReducer from "./pizzaReducer";


const rootReducer = combineReducers({
    pizzas: pizzaReducer,
    cart: cartReducer
})

export default rootReducer;