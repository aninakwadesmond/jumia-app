import { faCartPlus, faStar } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import Style from './empty.module.scss';

function EmptyCart() {
  return (
    <div className={Style.containerBox}>
      <div className={Style.content}>
        <div className={Style.message}>
          <p className={Style.shoppingContainer}>
            <img
              src="../../../public/images/shopping-cart.png"
              alt="cartImage"
            />
            <FontAwesomeIcon icon={faStar} />
          </p>

          <h4>Your cart is empty!</h4>
          <span>Browse our categories and discover our best deals!</span>
        </div>
        <button className={Style.button}>Start Shopping</button>
      </div>
    </div>
  );
}

export default EmptyCart;
