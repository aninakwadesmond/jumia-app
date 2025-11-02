import { createSlice } from '@reduxjs/toolkit';

const initialState = { otpEmail: '', email: '', code: [], password: '' };
const LoginWel = createSlice({
  name: 'login',
  initialState,
  reducers: {
    updateEmail(state, action) {
      state.otpEmail = action.payload;
    },
    updateEmailParent(state, action) {
      state.email = action.payload;
    },
    updatePassword(state, action) {
      state.password = action.payload;
    },
    updateCode(state, action) {
      state.code = action.payload;
    },
  },
});

export const { updateEmail, updateCode, updateEmailParent, updatePassword } =
  LoginWel.actions;
export default LoginWel.reducer;
