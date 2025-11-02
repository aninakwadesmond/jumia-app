import { useSelector } from 'react-redux';
import About from '../Components/About/About';
import CardComponent from '../Components/CardContainer/CardComponent';
import CartCount from '../Components/Carting/CartCount';
import EmptyCart from '../Components/EmptyCart/EmptyCart';
import Footer from '../Components/Footer/Footer';

import { addCart } from '../StoreFeautres/CartSlice';

function Cart() {
  const { cart } = useSelector((state) => state.cart);
  return (
    <>
      {cart.length > 0 ? <CartCount /> : <EmptyCart />}
      {/* <EmptyCart /> */}
      {/* <CartCount />; */}
      {/* <CardComponent
        heading="Recently Viewed"
        bgColor="#fff"
        row={1}
        all="orange"
      />
      <CardComponent
        heading="Recommended for you"
        bgColor="#fff"
        row={1}
        all="orange"
      />
      <CardComponent
        heading="Customers who viewed this also viewed"
        bgColor="#fff"
        row={1}
        all="orange"
      /> */}
      {/* <About /> */}
      <Footer />
    </>
  );
}

export default Cart;
