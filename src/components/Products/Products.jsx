import { useEffect, useState } from "react";
import './Products.css'
import ProductCard from "./ProductCard";
import { useSelector } from "react-redux";
import Skeleton from "./Skeleton";



const Products = ({ activeCategoryIndex, isLoading }) => {
    const pizzas = useSelector((state) => state.pizza.pizzas)




    return (
        <div className="products">

            {isLoading
                ? [...Array(10)].map((_, index) => <Skeleton key={index} />)
                : pizzas.map((pizza, index) => {
                    return <ProductCard {...pizza} key={index} />
                })
            }

        </div>
    )
}
export default Products;