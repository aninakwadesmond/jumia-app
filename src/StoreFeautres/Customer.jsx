import { createSlice } from '@reduxjs/toolkit';

const initialState = { path: 'My jumia account' };
const Customer = createSlice({
  name: 'customer',
  initialState,
  reducers: {
    setPath(state, action) {
      state.path = action.payload;
    },
  },
});

export const { setPath } = Customer.actions;
export default Customer.reducer;
