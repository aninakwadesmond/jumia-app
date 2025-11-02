import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Style from './card.module.scss';
import {
  faCarOn,
  faCircle,
  faMinus,
  faPlaneDeparture,
  faPlus,
  faTrashCan,
} from '@fortawesome/free-solid-svg-icons';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { calculate } from '../../StoreFeautres/CartSlice';
import { useEffect, useState } from 'react';
import Button from '../Button/Button';
import { Link } from 'react-router-dom';
import { selectedProduct } from '../../StoreFeautres/WelcomeSlice';

function CartCount() {
  const { cart, sum } = useSelector((state) => state.cart);
  console.log(sum);

  return (
    <div className={Style.container}>
      <div className={Style.cart}>
        <div className={Style.contain}>
          <div className={Style.cartContainer}>
            <h2>cart ({cart.length})</h2>
            {cart.map((cartItem, index) => (
              <EachCart cartItem={cartItem} key={index} />
            ))}

            {/* <EachCart /> */}
          </div>
          <div className={Style.stripe}>
            <div className={Style.cont}>
              <div className={Style.summary}>
                <h3>CART SUMMARY</h3>
                <div className={Style.subTotal}>
                  <p className={Style.amount}>
                    <span>subtotal</span>
                    <span>{`GH₵ ${sum.toFixed(2)}`}</span>
                  </p>
                  <p className={Style.free}>Delivery fees not included yet.</p>
                </div>
              </div>
              <div className={Style.tip}>
                <div className={Style.border}>
                  <p className={Style.pad}>
                    free Delivery <FontAwesomeIcon icon={faCarOn} />
                  </p>
                  <div className={Style.express}>
                    <p>
                      Jumia
                      <span>
                        <FontAwesomeIcon icon={faPlaneDeparture} /> Express
                      </span>
                    </p>
                    <p>Jumia Express items are eligible for free delivery </p>
                    <button>{`Checkout (GH₵ ${sum.toFixed(2)})`}</button>
                  </div>
                </div>
              </div>
            </div>
            <div className={Style.return}>
              <h2>Returns are easy</h2>
              <p>
                Free 7 days return if eligible <span>Detials</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function EachCart({ cartItem }) {
  const {
    id,
    title,
    availabilityStatus,
    thumbnail,
    discountPercentage,
    price,
    many,
  } = cartItem;
  const [count, setCount] = useState(many);

  const { cart, sum } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(calculate({ id, count }));
  }, [count]);

  function handleAddQuantity() {
    setCount((prev) => prev + 1);
  }

  function handleReduceQuantity() {
    if (count === 1) return;
    setCount((prevCount) => prevCount - 1);
  }

  let discountPrice = price + (discountPercentage / 100) * price;

  function handleSetDetails() {
    dispatch(selectedProduct(cartItem));
  }
  return (
    <div className={Style.info}>
      <Link to="/details" onClick={handleSetDetails}>
        <div className={Style.data}>
          <div className={Style.dataImageData}>
            <p>
              <img src={thumbnail} alt=" item-cart" />
            </p>
            <div className={Style.text}>
              <h4>{title}</h4>
              <p>
                <span className={Style.span}>Seller:</span>
                <span>Lorem ipsum dolor </span>
              </p>
              <div>
                <p>{availabilityStatus}</p>
              </div>
            </div>
          </div>
          <div className={Style.pricing}>
            <div className={Style.price}>
              <p className={Style.currentPrice}>
                <span>Gh₵</span>
                <span>{price}</span>
              </p>
              <div className={Style.discount}>
                <p className={Style.prevPrice}>
                  <span>Gh₵</span>
                  <span>{discountPrice.toFixed(2)}</span>
                </p>
                <p className={Style.percentage}>{`-${discountPercentage}%`}</p>
              </div>
              {/* <Button
              left={handleReduceQuantity}
              right={handleAddQuantity}
              count={many}
            /> */}
            </div>
          </div>
          {/* <div className={Style.remove}>
          <FontAwesomeIcon icon={faTrashCan} size="2x" />
          <span>Remove</span>
        </div> */}
        </div>
      </Link>
      <div className={Style.notLink}>
        <div className={Style.remove}>
          <FontAwesomeIcon icon={faTrashCan} size="2x" />
          <span>Remove</span>
        </div>
        <div style={{ marginRight: '5rem' }}>
          <Button
            left={handleReduceQuantity}
            right={handleAddQuantity}
            count={many}
          />
        </div>
      </div>
      {/* <div className={Style.pricing}>
        <div className={Style.price}>
          <p className={Style.currentPrice}>
            <span>Gh₵</span>
            <span>{price}</span>
          </p>
          <div className={Style.discount}>
            <p className={Style.prevPrice}>
              <span>Gh₵</span>
              <span>{discountPrice.toFixed(2)}</span>
            </p>
            <p className={Style.percentage}>{`-${discountPercentage}%`}</p>
          </div>
          <Button
            left={handleReduceQuantity}
            right={handleAddQuantity}
            count={many}
          />
        </div>
      </div> */}
    </div>
  );
}

{
  /* <Button
              left={handleReduceQuantity}
              right={handleAddQuantity}
              count={many}
            /> */
}
{
  /* <div className={Style.count}>
  <button
    onClick={handleReduceQuantity}
    style={{
      backgroundColor: count === 1 ? 'grey' : '',
      opacity: count === 1 ? 0.7 : '',
    }}
  >
    <FontAwesomeIcon icon={faMinus} size="1x" />
  </button>
  <span>{count}</span>
  <button onClick={handleAddQuantity}>
    <FontAwesomeIcon icon={faPlus} size="1x" />
  </button>
</div> */
}

export default CartCount;
