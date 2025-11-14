import { NavLink } from 'react-router-dom';
import cartIcon from '../../assets/cart-icon.svg'
import trashIcon from '../../assets/trash.svg'
import arrowIcon from '../../assets/arrow.svg'
import './Cart.css'
import CartItem from './CartItem';
import { useDispatch, useSelector } from 'react-redux';
import { removeAllProductsAction } from '../../actions/actions';
import { clearCart } from '../../reducers/cartSlice';
import EmptyCart from './EmptyCart';


const Cart = () => {
    const cart = useSelector((state) => state.cart);
    const dispatch = useDispatch();
    const summAllPrice = cart.reduce((sum, item) => {
        return sum + item.price
    }, 0)
    console.log(summAllPrice)

    return (
        <>

            <header className="header">
                <div className="header__logo">
                    <img src="/logo.svg" alt="" />
                </div>

            </header>
            {cart.length == 0
                ? <EmptyCart />
                : <div className="cart">
                    <div className="cart__top">
                        <h1><img className='cart__top__img' src={cartIcon} alt="" />Корзина</h1>
                        <div className='cart__delete' onClick={() => dispatch(clearCart())}>
                            <button>
                                <svg className='cart__delete__icon' width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M2.5 5H4.16667H17.5" stroke="#B6B6B6" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M6.66663 5.00001V3.33334C6.66663 2.89131 6.84222 2.46739 7.15478 2.15483C7.46734 1.84227 7.89127 1.66667 8.33329 1.66667H11.6666C12.1087 1.66667 12.5326 1.84227 12.8451 2.15483C13.1577 2.46739 13.3333 2.89131 13.3333 3.33334V5.00001M15.8333 5.00001V16.6667C15.8333 17.1087 15.6577 17.5326 15.3451 17.8452C15.0326 18.1577 14.6087 18.3333 14.1666 18.3333H5.83329C5.39127 18.3333 4.96734 18.1577 4.65478 17.8452C4.34222 17.5326 4.16663 17.1087 4.16663 16.6667V5.00001H15.8333Z" stroke="#B6B6B6" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M8.33337 9.16667V14.1667" stroke="#B6B6B6" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M11.6666 9.16667V14.1667" stroke="#B6B6B6" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                Очистить корзину
                            </button>
                        </div>
                    </div>

                    <div className="cart__list">
                        {cart.map((product, index) => (
                            <CartItem {...product} key={index} />
                        ))}

                    </div>
                    <div className="cart__info">
                        <div className="cart__info__total__count">
                            <p>Всего пицц: <span>{cart.length} шт.</span></p>
                        </div>
                        <div className="cart__info__total__price">
                            <p>Сумма заказа: <span>{summAllPrice} ₽</span></p>
                        </div>
                    </div>

                    <div className="cart__btns">
                        <div className="cart__btns__back">
                            <NavLink to="/">
                                <button>
                                    <img className="arrow__icon" src={arrowIcon} alt="" />
                                    Вернуться назад
                                </button>
                            </NavLink>
                        </div>
                        <div className="cart__btns__pay">
                            <button>Оплатить сейчас</button>
                        </div>
                    </div>

                </div>}

        </>
    )
}
export default Cart;