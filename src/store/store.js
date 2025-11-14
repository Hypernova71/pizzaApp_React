// REACT-REDUX
// import {createStore} from 'redux';
// import rootReducer from '../reducers';
// import pizzaReducer from '../reducers/pizzaReducer';
// const store = createStore(rootReducer);

// REDUX-TOOLKIT

import { configureStore } from "@reduxjs/toolkit";
import cartReducer from '../reducers/cartSlice'
import pizzaReducer from '../reducers/pizzaSlice'

const store = configureStore({
    reducer: {
        cart: cartReducer,
        pizza: pizzaReducer
    }
})


export default store;