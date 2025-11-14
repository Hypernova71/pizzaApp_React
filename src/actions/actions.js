import { ADD_TO_CART, DELETE_PRODUCT, REMOVE_ALL_PRODUCTS, RENDER_PIZZAS } from "../types";

export const renderPizzasAction = (pizzas) => ({ type: RENDER_PIZZAS, payload: pizzas });
export const addToCartAction = (product) => ({ type: ADD_TO_CART, payload: product })
export const deleteProductAction = (id) => ({ type: DELETE_PRODUCT, payload: id })
export const removeAllProductsAction = () => ({ type: REMOVE_ALL_PRODUCTS })