import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './App.css';

function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const parseCost = (costStr) => Number(String(costStr).replace(/[^0-9.]/g, '')) || 0;

  const calculateTotalAmount = () =>
    cartItems
      .reduce((total, item) => total + parseCost(item.cost) * item.quantity, 0)
      .toFixed(2);

  const calculateItemSubtotal = (item) =>
    (parseCost(item.cost) * item.quantity).toFixed(2);

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (itemName) => {
    dispatch(removeItem(itemName));
  };

  const handleCheckout = () => {
    alert('Checkout functionality coming soon!');
  };

  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>
      <h3>Total Cart Amount: ${calculateTotalAmount()}</h3>

      {cartItems.length === 0 ? (
        <p>Your cart is currently empty.</p>
      ) : (
        cartItems.map((item) => (
          <div key={item.name} className="cart-item">
            <img
              src={item.image}
              alt={item.name}
              style={{ width: '100px', height: '80px', objectFit: 'cover' }}
            />
            <div>
              <h4>{item.name}</h4>
              <p>Unit Cost: {item.cost}</p>
              <p>Subtotal: ${calculateItemSubtotal(item)}</p>
              <div>
                <button type="button" onClick={() => handleDecrement(item)}>
                  -
                </button>
                <span> {item.quantity} </span>
                <button type="button" onClick={() => handleIncrement(item)}>
                  +
                </button>
              </div>
              <button type="button" onClick={() => handleRemove(item.name)}>
                Delete
              </button>
            </div>
          </div>
        ))
      )}

      <div>
        <button type="button" className="btn-primary" onClick={onContinueShopping}>
          Continue Shopping
        </button>
        <button type="button" className="btn-primary" onClick={handleCheckout}>
          Checkout
        </button>
      </div>
    </div>
  );
}

export default CartItem;
