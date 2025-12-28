import { createSlice, createSelector } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  totalAmount: 0
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const newItem = action.payload;
      const existingItem = state.items.find(item => item.id === newItem.id);

      if (existingItem) {
        // Item exists, increment quantity
        existingItem.quantity += 1;
        existingItem.totalPrice = existingItem.price * existingItem.quantity;
      } else {
        // New item, add to cart
        state.items.push({
          id: newItem.id,
          name: newItem.name,
          price: newItem.price,
          quantity: 1,
          totalPrice: newItem.price
        });
      }

      // Recalculate total amount
      state.totalAmount = state.items.reduce(
        (total, item) => total + item.totalPrice,
        0
      );
    },

    removeItem: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find(item => item.id === id);

      if (existingItem) {
        if (existingItem.quantity === 1) {
          // Remove item completely
          state.items = state.items.filter(item => item.id !== id);
        } else {
          // Decrement quantity
          existingItem.quantity -= 1;
          existingItem.totalPrice = existingItem.price * existingItem.quantity;
        }

        // Recalculate total amount
        state.totalAmount = state.items.reduce(
          (total, item) => total + item.totalPrice,
          0
        );
      }
    },

    clearCart: (state) => {
      state.items = [];
      state.totalAmount = 0;
    }
  }
});

// Memoized selector for tax calculation
export const selectCartTax = createSelector(
  [(state) => state.cart.totalAmount],
  (totalAmount) => {
    console.log('Calculating tax...'); // Will only log when totalAmount changes
    return totalAmount * 0.1; // 10% tax
  }
);

// Selector for cart items count
export const selectCartItemsCount = createSelector(
  [(state) => state.cart.items],
  (items) => items.reduce((total, item) => total + item.quantity, 0)
);

export const { addItem, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;