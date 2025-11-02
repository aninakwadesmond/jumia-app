import { createSlice } from '@reduxjs/toolkit';

const initialState = { cart: [], sum: 0 };
export const CartSlide = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addCart(state, action) {
      state.cart = [...state.cart, action.payload].filter(
        (obj, index, self) => index === self.findIndex((o) => o.id === obj.id)
      );
    },
    calculate(state, action) {
      // console.log(action.payload);
      let initialContain = [...state.cart].filter(
        (el) => el.id === action.payload.id
      );
      let obj = initialContain[0];
      let getObj = {
        ...obj,
        many: action.payload.count,
        finalPrice: action.payload.count * obj?.price,
      };
      console.log(state.cart, obj);

      let finalCart = [...state.cart].map((el) =>
        el.id === action.payload.id ? (el = getObj) : el
      );
      state.cart = finalCart;
      console.log(finalCart);

      state.sum = [...finalCart]
        .map((el) => el.finalPrice)
        .reduce((acc, cur) => acc + cur, 0);
    },
  },
});

export const { addCart, calculate } = CartSlide.actions;

export default CartSlide.reducer;
