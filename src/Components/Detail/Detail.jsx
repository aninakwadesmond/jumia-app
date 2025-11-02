import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Style from './details.module.scss';
import {
  faArrowAltCircleRight,
  faCarBurst,
  faCartPlus,
  faCircleExclamation,
  faDotCircle,
  faExclamationCircle,
  faHandHoldingDollar,
  faHeart,
  faIcons,
  faIndustry,
  faListCheck,
  faMessage,
  faPaperPlane,
  faStar,
  faStepBackward,
  faTimesSquare,
  faTruckPickup,
} from '@fortawesome/free-solid-svg-icons';
import {
  faDribbble,
  faFacebook,
  faFacebookF,
  faWhatsapp,
  faXTwitter,
} from '@fortawesome/free-brands-svg-icons';
import CardComponent from '../CardContainer/CardComponent';
import Reviews from '../Reviews/Reviews';
import About from '../About/About';
import Footer from '../Footer/Footer';
import { useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useSwiperSlide } from 'swiper/react';
import { useSelector } from 'react-redux';
import { addCart, calculate } from '../../StoreFeautres/CartSlice';
import { useDispatch } from 'react-redux';
import Button from '../Button/Button';

function Detail() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scroll(0, 0);
  }, [pathname]);
  console.log(location);
  return (
    <div className={Style.mainLayout}>
      <div className={Style.details}>
        <div className={Style.carD}>
          <CardInfo />
          <Delivery />
        </div>
        {/* <div>
          <CardComponent
            heading="More items from this seller"
            bgColor="#fff"
            row={1}
            all="orange"
            width="100%"
            hideAll={true}
          />
          <CardComponent
            heading="Recently Viewed"
            bgColor="#fff"
            row={1}
            all="orange"
            width="100%"
            hideAll={true}
          />
        </div> */}
      </div>
      <Footer />
    </div>
  );
}

function CardInfo() {
  const { product } = useSelector((state) => state.welcome);
  const { cart } = useSelector((state) => state.cart);
  const [choose, setChoose] = useState(false);
  const dispatch = useDispatch();
  const [count, setCount] = useState(1);

  const {
    id,
    thumbnail: image,
    title,
    description,
    price,
    discountPercentage,
    stock,
    images,
  } = product;
  console.log(product);

  // let checker = false;

  function handleLeftReducer() {
    if (count === 1) return;
    setCount((prevCount) => prevCount - 1);
  }

  function handleRightIncrease() {
    setCount((prevCount) => prevCount + 1);
  }

  useEffect(() => {
    dispatch(calculate({ id, count }));
  }, [count]);

  useEffect(() => {
    cart.map((el) => {
      if (el.id === product.id) {
        setChoose(true);
      }
    });
  }, [product]);

  let oldPrice = price + (discountPercentage / 100) * price;

  let contain = { ...product, many: 1, finalPrice: price };

  function handleAddCart() {
    dispatch(addCart(contain));
    setChoose(true);
  }
  return (
    <div className={Style.card}>
      <div className={Style.detailed}>
        <div className={Style.content}>
          <div className={Style.images}>
            <div className={Style.imgContainer}>
              <img src={image} alt="images" />
            </div>
            <div className={Style.layout}>
              {images.map((elImage, index) => (
                <div key={index} className={Style.imageContain}>
                  <img src={elImage} alt="images container" />
                </div>
              ))}
            </div>
          </div>
          <div className={Style.about}>
            <div className={Style.relate}>
              <h2>
                <span>{title}</span>
                <FontAwesomeIcon icon={faHeart} />
              </h2>
              <p className={Style.pricing}>
                <span>{`GH₵ ${price.toFixed(2)}`}</span>
                <span>{`GH₵ ${oldPrice.toFixed(2)}`}</span>
                <span>{`-${discountPercentage}%`}</span>
              </p>
              <p className={Style.unit}>
                <FontAwesomeIcon icon={faCircleExclamation} />{' '}
                {`${stock}  units left`}
              </p>
              <p className={Style.deliver}>
                + delivery from GH₵ 11.00 ( free delivery if order above GH₵
                150.00 ) to Tema
              </p>
              <div className={Style.rating}>
                <p className={Style.star}>
                  {Array.from({ length: 5 }, (_, i) => i).map((el) => (
                    <FontAwesomeIcon icon={faStar} key={el} />
                  ))}
                </p>

                <p className={Style.verify}> (3 verified ratings)</p>
              </div>
              {!choose ? (
                <button onClick={handleAddCart}>
                  <FontAwesomeIcon icon={faCartPlus} />
                  <span>Add to cart</span>
                </button>
              ) : (
                <div className={Style.itemsCart}>
                  <Button
                    left={handleLeftReducer}
                    right={handleRightIncrease}
                    count={count}
                  />
                  <span className={Style.span}>
                    {' '}
                    ({`${count} item(s) added`}){' '}
                  </span>
                </div>
              )}
            </div>
            <div className={Style.promotion}>
              <h2>Promotions</h2>
              <div className={Style.promote}>
                <p>
                  <FontAwesomeIcon icon={faHandHoldingDollar} size="2x" />
                  <span>
                    Enjoy cheaper delivery fee when you select pickup at
                    checkPoint
                  </span>
                </p>
                <p>
                  <FontAwesomeIcon icon={faCarBurst} size="2x" />
                  <span>
                    Free delivery for order in Accra and Kumasi if order is
                    greater than GHC 150.00.Pick up station only.(Excluding
                    large)
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className={Style.share}>
          <div className={Style.links}>
            <h2>share this products</h2>
            <p>
              <FontAwesomeIcon icon={faFacebook} />
              <FontAwesomeIcon icon={faXTwitter} />
              <FontAwesomeIcon icon={faWhatsapp} />
            </p>
          </div>
          <span className={Style.report}>
            Report incorrect product information
          </span>
        </div>
      </div>
      <div className={Style.carding}>
        {/* <CardComponent
          heading="Sponsored products"
          bgColor="#fff"
          row={1}
          all="orange"
          width="100%"
          hideAll={true}
        /> */}
      </div>
      <div className={Style.productMessage}>
        <ProductsDetails />
      </div>
      <Specifications />
      {/* <CardComponent
        heading="Customers who viewed this also viewed"
        bgColor="#fff"
        row={1}
        all="orange"
        width="100%"
        hideAll={true}
      /> */}
      <Reviews />
    </div>
  );
}

function Delivery() {
  return (
    <div className={Style.side}>
      <DeliveryStation />
      <Seller />
      <Cataegories />
      <ContentImage />
      <Chat />
    </div>
  );
}

function Chat() {
  return (
    <div className={Style.chatBox}>
      <div className={Style.messaging}>
        <p>Do you have any question ? </p>
        <p>
          <FontAwesomeIcon icon={faMessage} />
          chat
        </p>
      </div>
    </div>
  );
}
function ContentImage() {
  return (
    <div className={Style.cardImage}>
      <div className={Style.cardContent}>
        <div className={Style.contained}>
          <div className={Style.Image}>
            <img src="../../../public/images/bh-4.jpg" alt="cars Image" />
          </div>
          <div className={Style.about}>
            <p className={Style.name}>Open Ear Sport...</p>
            <p className={Style.pricing}>GH₵ 80.40</p>
            <p className={Style.cent}>
              <span>GH₵ 160.80</span>
              <span>-50%</span>
            </p>
          </div>
        </div>
        <div className={Style.button}>
          <button>
            <FontAwesomeIcon icon={faCartPlus} />
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}

function Cataegories() {
  return (
    <div className={Style.lists}>
      <List icon={faListCheck}> Product details</List>
      <List icon={faIcons}> specifications</List>
      <List icon={faMessage}> verified customer feedback</List>
    </div>
  );
}

function List({ icon, children }) {
  return (
    <p>
      <FontAwesomeIcon icon={icon} />
      <span>{children}</span>
    </p>
  );
}

function Seller() {
  return (
    <div className={Style.seller}>
      <div className={Style.col}>
        <h2 className={Style.sell}>
          <span>Seller information</span>
          <FontAwesomeIcon icon={faArrowAltCircleRight} />
        </h2>
        <div className={Style.shop}>
          <h3>JUZEE Store-COD</h3>
          <div className={Style.follower}>
            <p>
              <span>94% Seller Score</span>
              <span>24 Followers</span>
            </p>
            <button>follow</button>
          </div>
        </div>
        <div className={Style.perform}>
          <h3>
            seller performance <FontAwesomeIcon icon={faExclamationCircle} />
          </h3>
          <div className={Style.rate}>
            <Performance>
              <span>Shipping:</span>
              <span>Excellent</span>
            </Performance>
            <Performance>
              <span>Quality Score:</span>
              <span>Excellent</span>
            </Performance>
            <Performance>
              <span>Customer Rating:</span> <span>Good</span>
            </Performance>
          </div>
        </div>
      </div>
    </div>
  );
}

function Performance({ children }) {
  return (
    <p className={Style.level}>
      <FontAwesomeIcon icon={faStar} />
      <div className={Style.text}>{children}</div>
    </p>
  );
}

function DeliveryStation() {
  return (
    <div className={Style.deliver}>
      <div className={Style.station}>
        <h2 className={Style.head}>Delivery & Returns</h2>
        <div className={Style.express}>
          <h3>
            <span>Jumia</span>
            <span>
              <FontAwesomeIcon icon={faPaperPlane} />
              Express
            </span>
          </h3>
          <p>
            <span>Enjoy fast delivery in main cities </span>
            <span>Details</span>
          </p>
        </div>

        <Location header="Choose your location" />
        <div className={Style.pickup}>
          <Pickup header="Pickup Station" icon={faIndustry}>
            <p>Delivery GH₵ 11.00 (free delivery if order above GH₵ 150.00)</p>
            <p>
              Ready for pickup between 01 October and 02 October if you place
              your order within the next 31mins
            </p>
          </Pickup>
          <Pickup header="Door Delivery" icon={faTruckPickup}>
            <p> Delivery Fees GH₵ 25.00 </p>
            <p>
              Ready for delivery between 01 October and 02 October if you place
              your order within the next 31mins
            </p>
          </Pickup>
          <Pickup header="Return Policy" icon={faCarBurst}>
            <p>
              Free return within 15 days for all eligible items.
              <span className={Style.more}>Details</span>
            </p>
          </Pickup>
        </div>
      </div>
    </div>
  );
}

function Pickup({ header, children, icon }) {
  return (
    <div className={Style.track}>
      <FontAwesomeIcon icon={icon} />
      <div className={Style.texting}>
        <div className={Style.detailing}>
          <h2 className={Style.address}> {header}</h2> <p>Details</p>
        </div>
        {children}
      </div>
    </div>
  );
}
function Location({ header }) {
  return (
    <div className={Style.choose}>
      <h2 className={Style.heading}>{header}</h2>
      <div className={Style.selectBoard}>
        <Select />
        <Select />
      </div>
    </div>
  );
}

function Select() {
  return (
    <select name="" id="">
      <option value="">Greater Accra</option>
      <option value="">Bono</option>
      <option value="">Ahafo</option>
      <option value="">Bono East</option>
      <option value="">Ashanti</option>
      <option value="">central</option>
      <option value="">eastern</option>
      <option value="">north east</option>
      <option value="">north</option>
      <option value="">savannah</option>
      <option value="">upper East</option>
      <option value="">upper west</option>
      <option value="">volta</option>
      <option value="">western</option>
      <option value="">western north</option>
    </select>
  );
}

function ProductsDetails() {
  return (
    <div className={Style.read}>
      <div>
        <h2>Products Details</h2>
        <div className={Style.details}>
          <ul>
            <li>
              <span>Open Ear Design for Comfort:</span> Open ear headphones with
              earhooks offer a personalized design and comfort, allowing sound
              to enter the ear naturally, reducing pressure on the eardrum and
              helping to protect ear health. Allowing you to listen to your
              favorite music for hours without discomfort, enjoy a truly
              comfortable experience for long listening sessions.
            </li>
            <li>
              <span>Excellent Sound Quality, Perceive Surroundings</span>: This
              open ear earbuds wireless bluetooth has excellent sound
              transmission performance and deliver deep bass and clear stereo
              sound for a natural, rich listening experience. Equipped with a
              microphone for superior call clarity. Open ear headphones allow
              you can easily perceive the changes in the surrounding environment
              while enjoying the music, ensuring the safety and comfort of use.
            </li>
            <li>
              <span> Various scenarios for use</span>: Open ear earbuds are made
              of lightweight PC material, IP54 waterproof and each earbuds
              weighs only 8g, You won't even feel the weight when you wear them.
              These open ear headphones are versatile and can meet the needs of
              multiple scenarios, such as running, outdoor sports, and workouts,
              swimming, making them an ideal companion for your daily life make
              you enjoy the music while paying attention to your surroundings.
            </li>
            <li>
              <span>LED Power Display, 36 Hours Playtime</span>: Our charging
              case is equipped with an LED display to keep you informed of the
              remaining battery power and charging status of the open ear
              earphones. The lightweight open design makes it convenient for you
              to carry without taking up any space. Open ear headphones can
              enjoy 4 hours of playback time when fully charged, extending to a
              total of 36 hours with the charging case for uninterrupted
              listening.
            </li>
            <li>
              <span>Experience True Wireless Freedom</span>: Uses advanced 5.3
              Bluetooth technology to ensure open ear headphones wireless
              bluetooth provides a low latency connection, freeing you from
              tangled cords and cables. With a Bluetooth range of 10 meters, you
              can enjoy freedom of movement while still enjoying clear sound
              quality. Multi-function touch buttons, free your hands and manage
              your audio and calls with a simple tap on the open ear earbuds,
              control music playback, volume, and answer calls.
            </li>
          </ul>
        </div>
        <div className={Style.important}>
          <h4>Important reminder</h4>
          <div>
            <p>
              1. After receiving the earphones, please fully charge them before
              using them. After a long period of transportation, the product's
              battery may have been depleted, they may not turn on, not because
              the product is faulty.
            </p>
            <p>
              2. If there is a Bluetooth connection on each side, please put the
              earphones back into the charging compartment, remove the earphones
              on each sides again, and wait for 10 seconds for the earphones to
              automatically pair.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Specifications() {
  return (
    <div className={Style.specification}>
      <div className={Style.spec}>
        <h2>specifications</h2>
        <div className={Style.layout}>
          <Feautures header="Key features" width={true}>
            <p>
              <FontAwesomeIcon icon={faDotCircle} /> Open Ear Design for Comfort
            </p>
            <p>
              <FontAwesomeIcon icon={faDotCircle} /> Excellent Sound Quapty,
              Perceive Surroundings
            </p>
            <p>
              <FontAwesomeIcon icon={faDotCircle} /> Various scenarios for use
            </p>
            <p>
              <FontAwesomeIcon icon={faDotCircle} /> LED Power Display, 36 Hours
              Playtime
            </p>
            <p>
              <FontAwesomeIcon icon={faDotCircle} /> Experience True Wireless
              Freedom
            </p>
          </Feautures>
          <Feautures header="What’s in the box" width={true}>
            <p>
              <FontAwesomeIcon icon={faDotCircle} /> Bluetooth earphone,
              Charging cable, Manual
            </p>
          </Feautures>

          <Feautures header="Specifications">
            <p>
              <span>SKU</span>: GE779EA3RUVYSNAFAMZ
            </p>
            <p>
              <span>Product Line</span>: JUZEE Store-COD
            </p>
            <p>
              <span>Model</span>: Y3
            </p>
            <p>
              <span>Production Country</span>: China
            </p>
            <p>
              <span>Size (L x W x H cm)</span> : 14x10x4
            </p>
            <p>
              <span>Weight (kg)</span>: 0.12
            </p>
            <p>
              <span>Color</span>: Black
            </p>
            <p>
              <span>Main Material</span>: ABS
            </p>
            <p>
              <span>Shop Type</span> : Jumia Mall
            </p>
            <p>
              <span>Warranty Type</span>: Repair by Vendor
            </p>
          </Feautures>
        </div>
      </div>
    </div>
  );
}

function Feautures({ header, children, width }) {
  return (
    <div className={Style.content} style={width ? { height: '15rem' } : {}}>
      <h3>{header}</h3>
      <div>{children}</div>
    </div>
  );
}

export default Detail;
