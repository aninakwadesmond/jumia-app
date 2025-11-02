import { createSlice } from '@reduxjs/toolkit';

const initialState = { product: {} };
export const WelcomeStore = createSlice({
  name: 'welcome',
  initialState,
  reducers: {
    selectedProduct(state, action) {
      state.product = action.payload;
    },
  },
});

export const { selectedProduct } = WelcomeStore.actions;

export default WelcomeStore.reducer;
