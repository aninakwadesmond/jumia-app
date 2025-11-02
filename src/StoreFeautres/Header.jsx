import { createSlice } from '@reduxjs/toolkit';

const initialState = { accountOpen: false, openHelp: false };

const HeaderSlice = createSlice({
  name: 'headerSlice',
  initialState,
  reducers: {
    toggleModal(state, action) {
      console.log(action.payload);
      state.openHelp = false;
      state.accountOpen = state.accountOpen
        ? action.payload
        : !state.accountOpen;
    },
    toggleHelp(state, action) {
      console.log(action.payload);
      state.accountOpen = false;
      state.openHelp = action.payload || !state.openHelp;
    },
  },
});

export const { toggleModal, toggleHelp } = HeaderSlice.actions;
export default HeaderSlice.reducer;
