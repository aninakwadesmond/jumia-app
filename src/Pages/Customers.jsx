import { useDispatch } from 'react-redux';
import Customer from '../Components/Customer/Customer';
import { useLocation } from 'react-router-dom';
import { toggleHelp, toggleModal } from '../StoreFeautres/Header';
import { useEffect } from 'react';

function Customers() {
  const { pathname } = useLocation();
  const dispatch = useDispatch();

  // useEffect(() => {
  //   console.log(pathname);
  //   window.scroll(0, 0);
  //   dispatch(toggleHelp(false));
  //   dispatch(toggleModal(false));
  // }, [pathname]);
  return (
    <div>
      <Customer />
    </div>
  );
}

export default Customers;
