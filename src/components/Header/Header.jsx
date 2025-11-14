import { useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';
import './Header.css'

const Header = () => {
    const cart = useSelector(state => state.cart);
    const totalProductsPrice = cart.reduce((sum, product) =>{
        return sum + product.price;
    }, 0)


    return (
        <>
            <header className="header">
                <div className="header__logo">
                    <img src="/logo.svg" alt="" />
                </div>
                <div className="header__cart">
                    <NavLink to="/cart">
                        <button>
                            <p>{totalProductsPrice} тг</p>
                            <div> <img src="/cart.svg" alt="" /></div>
                            <p>{cart.length}</p>
                        </button>
                    </NavLink>
                </div>
            </header>
        </>
    )
}

export default Header;