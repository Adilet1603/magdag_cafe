import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: { cartOpen: false },
  reducers: {
    toggleCart: (state) => { state.cartOpen = !state.cartOpen; },
    openCart: (state) => { state.cartOpen = true; },
    closeCart: (state) => { state.cartOpen = false; },
  },
});

export const { toggleCart, openCart, closeCart } = uiSlice.actions;
export default uiSlice.reducer;