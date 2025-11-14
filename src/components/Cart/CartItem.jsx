import cartDelete from '../../assets/cart-delete.svg'
import cartPlus from '../../assets/cart-plus.svg'
import cartMinus from '../../assets/cart-minus.svg'
import { useDispatch } from 'react-redux'
import { deleteProductAction } from '../../actions/actions'
import { removeFromCart } from '../../reducers/cartSlice'

const CartItem = ({ id, title, imageUrl, size, type, price }) => {
    const dispatch = useDispatch()
    return (
        <>
            <div className="cart__item">
                <div className="cart__item__img">
                    <img src={imageUrl} alt="" />
                </div>
                <div className="cart__item__desc">
                    <h2>{title}</h2>
                    <p>{type} тесто, {size} см.</p>
                </div>
                <div className="cart__item__count">
                    <button className='count__minus'>
                        <img src={cartMinus} alt="" />
                    </button>
                    <div className='count__number'>1</div>
                    <button className='count__plus'>
                        <img src={cartPlus} alt="" />
                    </button>
                </div>
                <div className="cart__item__total">
                    <p>{price} ₽ </p>
                </div>
                <div className="cart__item__delete">
                    <button className='delete__btn' onClick={() => dispatch(removeFromCart(id))}>
                        <img src={cartDelete} alt="" />
                    </button>
                </div>
            </div>
        </>
    )
}
export default CartItem;