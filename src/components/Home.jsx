import { useEffect, useState } from "react";
import Categories from "./Categories/Categories";
import Header from "./Header/Header";
import Products from "./Products/Products";
import Sort from "./Sort/Sort";
import { useDispatch, useSelector } from "react-redux";
import { renderPizzasAction } from "../actions/actions";
import { renderPizzas } from "../reducers/pizzaSlice";


const Home = () => {
    const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
    const dispatch = useDispatch();
    const [sortParam, setSortParam] = useState({
        name: 'популярности', sortProperty: 'rating',
    })
    const [isLoading, setIsLoading] = useState(true);

    const toUpdatePizzaState = (pizzas) => {

        setTimeout(() => {
            setIsLoading(false)
            dispatch(renderPizzas(pizzas))
        }, 1000)


    }
    const cart = useSelector((state) => state);
    console.log(cart)

    useEffect(() => {
        fetch(`https://63f8584d1dc21d5465bd45c5.mockapi.io/product?${activeCategoryIndex > 0 ? `category=${activeCategoryIndex}` : ``}&sortBy=${sortParam.sortProperty}`)
            .then(res => res.json())
            .then(data => toUpdatePizzaState(data))
    }, [activeCategoryIndex, sortParam])

    return (
        <>
            <Header />
            <div className="wrap">
                <Categories activeCategoryIndex={activeCategoryIndex} setActiveCategoryIndex={setActiveCategoryIndex} />
                <Sort setSortParam={setSortParam} />
            </div>
            <div className="content">
                <h1>Все пиццы</h1>
                <Products activeCategoryIndex={activeCategoryIndex} isLoading={isLoading} />
            </div>
        </>
    )
}
export default Home;