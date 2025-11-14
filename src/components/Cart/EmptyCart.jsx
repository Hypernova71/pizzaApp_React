import { NavLink } from 'react-router-dom';
import emptyCart from '../../assets/empty-cart.svg'

const EmptyCart = () => {
    return (
        <>
            <div className="empty__cart">
                <div className="container">
                    <h3>Корзина пустая
                        😕</h3>
                    <p>Вероятней всего, вы не заказывали ещё пиццу.</p>
                    <p>Для того, чтобы заказать пиццу, перейди на главную страницу.</p>
                    <img src={emptyCart} alt="" />
                    <NavLink to="/">
                        <button className="empty__cart__btn">
                            Вернуться назад
                        </button>
                    </NavLink>
                </div>
            </div>
        </>
    )
}
export default EmptyCart;