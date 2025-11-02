import { configureStore } from '@reduxjs/toolkit';
import WelcomeStoreReducer from './StoreFeautres/WelcomeSlice';
import CartSlideReducer from './StoreFeautres/CartSlice';
// import LoginWelReducer from './StoreFeautures/LoginWel';
import LoginWelReducer from './StoreFeautres/LoginWel';
import HeaderReducer from './StoreFeautres/Header';
import CustomerReducer from './StoreFeautres/Customer';
import HelperReducer from './StoreFeautres/Help';

const store = configureStore({
  reducer: {
    welcome: WelcomeStoreReducer,
    cart: CartSlideReducer,
    login: LoginWelReducer,
    header: HeaderReducer,
    customer: CustomerReducer,
    helper: HelperReducer,
  },
});

export default store;
