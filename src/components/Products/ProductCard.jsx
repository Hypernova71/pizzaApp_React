import { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCartAction } from "../../actions/actions";
import { addToCard } from "../../reducers/cartSlice";


const ProductCard = ({ id,title, imageUrl, types, sizes, price, category }) => {
    const [sizeActive, setSizeActive] = useState(0);
    const [countProduct, setCountProduct] = useState(0);
    const [typeClassActive, setTypeClassActive] = useState(0);
    const typeNames = ['тонкое', 'традиционное'];
    const dispatch = useDispatch();
    const addToCartHandler = () => {
        setCountProduct(countProduct + 1)
        dispatch(addToCard({
            id,
            title,
            imageUrl,
            size:sizes[sizeActive],
            type:typeNames[typeClassActive],
            price
        }))
    
    }

    return (
        <div className="product__card">
            <div className="product__card__img">
                <img src={imageUrl} alt="" />
            </div>
            <h3 className="product__card__title">
                {title}
            </h3>
            <div className="product__card__param">
                <div className="param__type">
                    {types.map((type, index) => {
                        return <div key={index} onClick={() => setTypeClassActive(index)} className={typeClassActive === index ? 'param__type__item active' : 'param__type__item'}>{typeNames[type]}</div>
                    })}

                </div>
                <div className="param__size">
                    {sizes.map((item, index) => {
                        return <div onClick={() => setSizeActive(index)} className={sizeActive === index ? 'param__size__item active' : 'param__size__item'} key={index}>{item} см.</div>
                    })}
                </div>
            </div>
            <div className="product__card__bottom">
                <p className="product__card__price">от {price} ₽</p>
                <button onClick={addToCartHandler} className={countProduct > 0 ? 'card__button active' : 'card__button'}>
                    <div> <svg className="my__icon" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.8 4.8H7.2V1.2C7.2 0.5373 6.6627 0 6 0C5.3373 0 4.8 0.5373 4.8 1.2V4.8H1.2C0.5373 4.8 0 5.3373 0 6C0 6.6627 0.5373 7.2 1.2 7.2H4.8V10.8C4.8 11.4627 5.3373 12 6 12C6.6627 12 7.2 11.4627 7.2 10.8V7.2H10.8C11.4627 7.2 12 6.6627 12 6C12 5.3373 11.4627 4.8 10.8 4.8Z" fill="#EB5A1E" />
                    </svg>
                        Добавить</div>
                    <div className={countProduct > 0 ? 'count__product active' : 'count__product'}>{countProduct === 0 ? '' : countProduct}</div></button>
            </div>
        </div>
    )
}
export default ProductCard;