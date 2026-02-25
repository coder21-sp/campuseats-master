import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromCart, updateQuantity, clearCart, toggleCart } from '../store/cartSlice'

const Cart = () => {
  const dispatch = useDispatch();
  const { cartItems, isCartOpen } = useSelector(state => state.cart)
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  if (!isCartOpen) return null;

  return (
    <div className="position-fixed top-0 end-0 h-100 glass shadow-lg p-4 animate-fade-in" style={{ width: '100%', maxWidth: '400px', zIndex: 1050, borderLeft: '1px solid var(--glass-border)' }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="m-0 text-gradient">Your Order</h2>
        <button className="btn btn-sm glass rounded-circle p-2" onClick={() => dispatch(toggleCart())}>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>

      <div className="overflow-auto mb-4" style={{ maxHeight: 'calc(100vh - 250px)' }}>
        {cartItems.length === 0 ? (
          <div className="text-center py-5 text-muted">
            <p className="fs-5">Your cart is empty</p>
          </div>
        ) : (
          cartItems.map((item) => (
            <div key={item.id} className="glass p-3 rounded-4 mb-3 border-0">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="m-0 fw-bold">{item.name}</h6>
                  <span className="text-secondary small">₹{item.price * item.quantity}</span>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <div className="d-flex align-items-center glass rounded-pill px-2">
                    <button className="btn btn-link text-primary p-1" onClick={() => dispatch(updateQuantity({ id: item.id, amount: -1 }))}>-</button>
                    <span className="px-2">{item.quantity}</span>
                    <button className="btn btn-link text-primary p-1" onClick={() => dispatch(updateQuantity({ id: item.id, amount: 1 }))}>+</button>
                  </div>
                  <button className="btn btn-link text-danger p-0" onClick={() => dispatch(removeFromCart(item.id))}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="mt-auto border-top border-secondary pt-4">
        <div className="d-flex justify-content-between mb-3">
          <span className="text-muted">Total Amount</span>
          <span className="fs-3 fw-bold text-secondary">₹{total}</span>
        </div>
        <div className="d-grid gap-2">
          <button className="btn btn-primary btn-lg rounded-pill" disabled={cartItems.length === 0}>
            Checkout Now
          </button>
          <button className="btn btn-link text-muted" onClick={() => dispatch(clearCart())}>
            Clear All
          </button>
        </div>
      </div>
    </div>
  )
}

export default Cart;