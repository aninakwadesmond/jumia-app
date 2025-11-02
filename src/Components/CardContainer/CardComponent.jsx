import {
  faArrowAltCircleRight,
  faHeart,
  faMinus,
  faPlus,
  faTags,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import Style from './card.module.scss';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { selectedProduct } from '../../StoreFeautres/WelcomeSlice';
import { useEffect, useState } from 'react';

function CardComponent({
  heading,
  font,
  timer,
  bgColor,
  row,
  all,
  width,
  hideAll,
  add,
  colorbg,
  data,
}) {
  const count = useSelector((state) => state.welcome);
  // console.log(count);
  const { products } = data;
  console.log(products);

  return (
    <div
      className={Style.cardContain}
      style={colorbg ? { backgroundColor: colorbg } : {}}
    >
      <div
        className={Style.content}
        style={bgColor ? { backgroundColor: bgColor } : {}}
      >
        <div className={Style.header}>
          <p className={Style.flash} style={all ? { color: 'black' } : {}}>
            {font && <FontAwesomeIcon icon={faTags} />}
            {heading}
          </p>
          {timer && <p className={Style.timer}>Time left: 3h : 27m : 22s</p>}
          {!hideAll && (
            <p className={Style.all} style={all ? { color: all } : {}}>
              See All <FontAwesomeIcon icon={faArrowAltCircleRight} />
            </p>
          )}
        </div>
      </div>
      <div className={Style.layout}>
        {products.slice(0, 6 * row).map((product) => (
          <Carding hideAll={hideAll} product={product} add={add} />
        ))}
      </div>
    </div>
  );
}

function Carding({ hideAll, product, add }) {
  // const { product } = useSelector((state) => state.welcome);

  const disptch = useDispatch();
  const { thumbnail: image, title, price, stock, discountPercentage } = product;

  let oldPrice = price + (discountPercentage / 100) * price;

  let percentWidth = stock;

  switch (stock) {
    case stock > 20:
      percentWidth = 100;
      break;
    case (stock > 15) & (stock < 20):
      percentWidth = 75;
      break;
    case (stock >= 10) & (stock < 15):
      percentWidth = 50;
      break;
    case (stock > 5) & (stock < 10):
      percentWidth = 25;
      break;
    case (stock >= 1) & (stock < 5):
      percentWidth = 10;
      break;
  }

  return (
    <Link to="details" onClick={() => disptch(selectedProduct(product))}>
      <div className={Style.carding}>
        <div className={Style.image}>
          <img src={image} />
          <p>{`-${discountPercentage}%`}</p>
          {product && <FontAwesomeIcon icon={faHeart} />}
        </div>
        <div className={Style.text}>
          <p className={Style.productName}>
            {title.length > 20
              ? title.split('').slice(0, 20).join('').concat('...')
              : title}
          </p>
          <p className={Style.currentPrice}>{`Ghc ${price}`}</p>
          <p className={Style.oldPrice}>{`Ghc ${oldPrice.toFixed(2)}`}</p>
        </div>

        {!hideAll && (
          <div className={Style.itemLeft}>
            <p>{`${stock} items left`}</p>
            <div>
              <p style={{ width: `${percentWidth}%` }}></p>
            </div>
          </div>
        )}
        {add && (
          <div className={Style.hit} onClick={(e) => e.preventDefault()}>
            {/* <button>Add to cart</button> */}
            <div className={Style.addMore}>
              <button>
                <FontAwesomeIcon icon={faPlus} />
              </button>
              <span>1</span>
              <button>
                <FontAwesomeIcon icon={faMinus} />
              </button>
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}

export default CardComponent;
