import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Section from '../../components/Section';
import {
  clearCart,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
  selectCartItems,
  selectCartTotalPrice,
  selectCartTotalQuantity,
  selectRollbackMessage,
} from './cartSlice';

export default function CartDemo() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const quantity = useSelector(selectCartTotalQuantity);
  const total = useSelector(selectCartTotalPrice);
  const rollbackMessage = useSelector(selectRollbackMessage);

  return (
    <Section
      title="5. Cart: derived selectors + optimistic rollback"
      concept="Cart totals are derived with createSelector. Optimistic actions update UI first, then rollback when a simulated request fails."
    >
      <div className="stats">
        <span>Items: {quantity}</span>
        <span>Total: ${total.toFixed(2)}</span>
      </div>
      {rollbackMessage && <p className="warning">{rollbackMessage}</p>}
      {items.length === 0 ? <p>No items yet. Add products from the RTK Query section.</p> : null}
      <ul className="list">
        {items.map((item) => (
          <li key={item.id} className="list-item">
            <div>
              <strong>{item.title}</strong>
              <small>${item.price} × {item.quantity}</small>
            </div>
            <div className="row compact-buttons">
              <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
              <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
              <button className="danger" onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
            </div>
          </li>
        ))}
      </ul>
      <button className="secondary" onClick={() => dispatch(clearCart())}>Clear cart</button>
    </Section>
  );
}
