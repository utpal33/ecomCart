import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cartSlice',
  initialState,
  reducers: {
    addToCart(state, action) {
      const prod = action.payload;
      const existingItem = state.items.find((item) => item.id === prod.id); //false
      if (!existingItem) {
        //true
        state.items.push({ ...prod, cartQuantity: 1 });
      } else if (existingItem.cartQuantity < 5) {
        existingItem.cartQuantity += 1;
      }
    },
    decrementQuantity(state, action) {
      const existingItem = state.items.find(
        (prod) => prod.id === action.payload.id
      );
      if (!existingItem) return;
      if (existingItem?.cartQuantity > 1) {
        existingItem.cartQuantity -= 1;
      } else {
        state.items = state.items.filter(
          (prod) => prod.id !== action.payload.id
        );
      }
    },
    removeFromCart(state, action) {
      const id = action.payload;
      state.items = state.items.filter((item) => item.id !== id);
    },
    clearCart(state, action) {
      state.items = [];
    },
  },
});

export const cartItemCount = (state) => {
  const result = state.cart.items.reduce((acc, item) => {
    return acc + item.cartQuantity;
  }, 0);
  return result;
};
export const { addToCart, removeFromCart, clearCart, decrementQuantity } =
  cartSlice.actions;
export default cartSlice.reducer;
