import React, { useEffect } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Welcome from './Pages/Welcome';
import RootNavigation from './Components/RootNavigation/RootNavigation';
import Cart from './Pages/Cart';
import ProductsDetails from './Pages/ProductsDetails';
import Customers from './Pages/Customers';
import Account from './Pages/Account';
import Management from './Pages/Management';
import RecentlyViewed, { loader } from './Pages/RecentlyViewed';
import Helping from './Pages/Helping';
import { Provider } from 'react-redux';
import store from './store';
import Login, { action as LoginAction } from './Pages/Login';
import { loader as loadItems } from './Pages/Welcome';
import { GoogleOAuthProvider } from '@react-oauth/google';
import LoginWelcome, { action } from './Pages/LoginWelcome';
import { action as actionOtp } from './Pages/ConfirmOtp';
import ConfirmOtp from './Pages/ConfirmOtp';
import { loader as LoaderViewed } from './Pages/RecentlyViewed';
const router = createBrowserRouter([
  {
    path: '',
    id: 'products',
    element: <RootNavigation />,
    loader: loadItems,
    children: [
      { index: true, element: <Welcome /> },
      { path: 'cart', element: <Cart /> },
      { path: 'details', element: <ProductsDetails /> },
      { path: 'customer', element: <Customers /> },
      { path: 'help', element: <Helping /> },
    ],
  },
  {
    path: 'account',
    loader: LoaderViewed,
    id: 'product',
    children: [
      {
        path: 'payment',
        element: <Account />,
      },
      {
        path: 'recently-viewed',
        element: <RecentlyViewed />,
      },
    ],
  },
  {
    path: 'account/management',
    element: <Management />,
  },
  {
    path: 'login',
    children: [
      { index: true, element: <Login />, action: LoginAction },
      { path: 'welcome', element: <LoginWelcome />, action: action },
      { path: 'welcome/otp', element: <ConfirmOtp />, action: actionOtp },
    ],
  },
]);

const clientId =
  '372290088811-83q0f99qif1g5qjtdduhecn4bi20ucn1.apps.googleusercontent.com';
function App() {
  return (
    <Provider store={store}>
      <GoogleOAuthProvider clientId={clientId}>
        <RouterProvider router={router}></RouterProvider>
      </GoogleOAuthProvider>
    </Provider>
  );
}

export default App;
