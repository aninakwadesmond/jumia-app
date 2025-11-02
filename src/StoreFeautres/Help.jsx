import { createSlice } from '@reduxjs/toolkit';

const initialState = { askNumber: 0, Modal: '' };

const Helper = createSlice({
  name: 'help',
  initialState,
  reducers: {
    setAsk(state, action) {
      state.askNumber = action.payload;
    },
    setModal(state, action) {
      state.Modal = action.payload;
    },
  },
});

export const { setAsk, setModal } = Helper.actions;
export default Helper.reducer;
