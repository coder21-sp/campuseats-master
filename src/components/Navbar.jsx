import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleCart } from '../store/cartSlice';

const Navbar = () => {
    const dispatch = useDispatch();
    const { cartItems } = useSelector(state => state.cart);
    const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <nav className="glass sticky-top py-3 mb-5">
            <div className="container d-flex justify-content-between align-items-center">
                <h1 className="m-0 fs-3 text-gradient">CampusEats</h1>

                <div
                    className="position-relative cursor-pointer"
                    onClick={() => dispatch(toggleCart())}
                    style={{ cursor: 'pointer' }}
                >
                    <div className="bg-glass p-2 rounded-circle" style={{ animation: totalItems > 0 ? 'cartBounce 0.5s ease' : 'none' }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                            <circle cx="9" cy="21" r="1"></circle>
                            <circle cx="20" cy="21" r="1"></circle>
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                        </svg>
                    </div>
                    {totalItems > 0 && (
                        <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary">
                            {totalItems}
                        </span>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
