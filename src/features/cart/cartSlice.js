import { createSlice, createSelector } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  lastRollbackMessage: '',
};

const findCartItem = (items, id) => items.find((item) => item.id === id);

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existing = findCartItem(state.items, product.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...product, quantity: 1 });
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    increaseQuantity: (state, action) => {
      const existing = findCartItem(state.items, action.payload);
      if (existing) existing.quantity += 1;
    },
    decreaseQuantity: (state, action) => {
      const existing = findCartItem(state.items, action.payload);
      if (existing && existing.quantity > 1) existing.quantity -= 1;
    },
    clearCart: (state) => {
      state.items = [];
    },
    optimisticAddToCart: (state, action) => {
      const product = action.payload;
      const existing = findCartItem(state.items, product.id);
      if (existing) existing.quantity += 1;
      else state.items.push({ ...product, quantity: 1, optimistic: true });
      state.lastRollbackMessage = '';
    },
    rollbackOptimisticAdd: (state, action) => {
      const product = action.payload;
      const existing = findCartItem(state.items, product.id);
      if (existing?.quantity > 1) {
        existing.quantity -= 1;
      } else {
        state.items = state.items.filter((item) => item.id !== product.id);
      }
      state.lastRollbackMessage = `Rolled back failed add for ${product.title}`;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
  optimisticAddToCart,
  rollbackOptimisticAdd,
} = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectRollbackMessage = (state) => state.cart.lastRollbackMessage;
export const selectCartTotalQuantity = createSelector([selectCartItems], (items) =>
  items.reduce((total, item) => total + item.quantity, 0)
);
export const selectCartTotalPrice = createSelector([selectCartItems], (items) =>
  items.reduce((total, item) => total + item.price * item.quantity, 0)
);

export default cartSlice.reducer;
