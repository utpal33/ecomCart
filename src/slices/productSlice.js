import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export const fetchProducts = createAsyncThunk('products', async () => {
  const res = await fetch('https://dummyjson.com/products');
  const data = await res.json();
  return data.products;
});

const initialState = {
  items: [],
  status: undefined,
  error: null,
  type: null,
  meta: null,
};

const productsSlice = createSlice({
  name: 'productSlice',
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.status = 'fullfilled';
      state.items = action.payload;
      state.type = action.type;
      state.meta = action.meta;
    });
  },
});

export default productsSlice.reducer;
