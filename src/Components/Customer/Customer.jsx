import { faSellsy } from '@fortawesome/free-brands-svg-icons';
import {
  faArrowLeft,
  faCreditCard,
  faEnvelope,
  faEye,
  faGift,
  faHeart,
  faPaperPlane,
  faPencil,
  faRecycle,
  faSpinner,
  faTicket,
  faTruckFast,
  faUser,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Style from './customer.module.scss';
import Footer from '../Footer/Footer';
import CardComponent from '../CardContainer/CardComponent';
import { Suspense, useEffect, useState } from 'react';
import {
  Await,
  Form,
  Link,
  useLocation,
  useNavigate,
  useRouteLoaderData,
  useSearchParams,
} from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setPath } from '../../StoreFeautres/Customer';
import { toggleHelp, toggleModal } from '../../StoreFeautres/Header';
function Customer() {
  const { affordable, sports, beauty } = useRouteLoaderData('products');

  return (
    <div className={Style.accounting}>
      <div className={Style.container}>
        <div className={Style.side}>
          <SideBar />
          <Details />
        </div>
      </div>

      <Suspense fallback={<p style={{ textAlign: 'center' }}>Loading</p>}>
        <Await resolve={affordable}>
          {(affordable) => (
            <CardComponent
              heading="Recommended for you"
              bgColor="#fff"
              row={1}
              all="orange"
              data={affordable}
            />
          )}
        </Await>
      </Suspense>

      <Suspense fallback={<p style={{ textAlign: 'center' }}>Loading...</p>}>
        <Await resolve={sports}>
          {(sports) => (
            <CardComponent
              heading="Recently Viewed"
              bgColor="#fff"
              row={1}
              all="orange"
              data={sports}
            />
          )}
        </Await>
      </Suspense>
      <Footer width={100} />
    </div>
  );
}

function Details() {
  const { path } = useSelector((state) => state.customer);
  return (
    <div className={Style.more}>
      {path === 'My jumia account' && <AccountInfo />}
      {path === 'orders' && (
        <Orders
          header="Orders"
          nav1=" ongoing/deliverd ( 10 )"
          nav2="cancelled/returned ( 11 )"
        />
      )}
      {path === 'inbox' && <Inbox />}
      {path === 'pending review' && <Pending />}
      {path === 'vouchers' && (
        <Orders
          vouchers={true}
          header="Vouchers"
          nav1="Active"
          nav2="Inactive"
          main="You currently have no available Jumia Credit"
          more=" All your available Jumia credit and coupons will be displayed here"
          image={faGift}
        />
      )}
      {path === 'wishList' && (
        <Orders
          vouchers={true}
          header="Wishlist"
          main="You haven’t saved an item yet!"
          more="Found something you like? Tap on the heart shaped icon next to the item to add it to your wishlist! All your saved items will appear here."
          image={faHeart}
        />
      )}
      {path === 'follow sellers' && (
        <Orders
          vouchers={true}
          header="Followed Sellers"
          main="You don't follow any seller !"
          more="All your followed sellers will be displayed here"
          image={faPaperPlane}
          btext="Start shopping"
        />
      )}
      {path === 'newsletter reference' && <NewsLetter />}
      {path === 'address books' && <AddressBook />}
      {path == 1 && <OrderDetails />}
      {path === 'editPersonalInfo' && <EditPersonalInfo />}
    </div>
  );
}

function EditPersonalInfo() {
  const navigate = useNavigate();
  return (
    <div className={Style.editInfo}>
      <div className={Style.board}>
        <FontAwesomeIcon icon={faArrowLeft} onClick={navigate(-1)} />

        <h2>Edit Address</h2>
      </div>
      <Form className={Style.formData}>
        <div className={Style.layout}>
          <InputCollection title="first name" />
          <InputCollection title="last name" />
          <div className={Style.numberCode}>
            <InputNumber />
            <InputCollection title="Phone number" type="tel" />
          </div>
          <div className={Style.numberCode}>
            <InputNumber />
            <InputCollection
              title="Additional phone  number"
              type="tel"
              placeholder="Enter your additional phone number"
            />
          </div>
        </div>
        <div className={Style.columnItems}>
          <InputCollection title="Adress" type="text" />
          <InputCollection title="Additional Information" type="text" />
        </div>
        <div className={Style.layout} style={{ marginTop: '4rem' }}>
          <InputCollection title="Region" type="text">
            <ChooseRegion />
          </InputCollection>
          <InputCollection title="City" type="text">
            <ChooseRegion />
          </InputCollection>
        </div>
        <p className={Style.buttoN}>
          <button type="button">Save</button>
        </p>
      </Form>
    </div>
  );
}

function ChooseRegion() {
  return (
    <select name="" id="">
      <option value="">Eastern</option>
      <option value="">Volta</option>
      <option value="">Ashanti</option>
    </select>
  );
}

function InputNumber() {
  return (
    <p className={Style.Item}>
      <span className={Style.title} style={{ backgroundColor: '#ffffff49' }}>
        Prefix
      </span>
      {/* <inpiut>+233</inpiut> */}
      <h2>+223</h2>
    </p>
  );
}

function InputCollection({ title, type = 'text', placeholder = '', children }) {
  return (
    <p className={Style.Item}>
      {children ? children : <input type={type} placeholder={placeholder} />}

      <span className={Style.title}>{title}</span>
    </p>
  );
}
function OrderDetails() {
  const navigate = useNavigate();
  return (
    <div className={Style.orderDetail}>
      <div className={Style.orderHead}>
        <h2 className={Style.header}>
          <FontAwesomeIcon icon={faArrowLeft} onClick={() => navigate(-1)} />
          Order Details
        </h2>

        <div className={Style.containerBox}>
          <div className={Style.orderNumber}>
            <div className={Style.orderMessage}>
              <h3>Order nº 372825376</h3>
              <div className={Style.howMany}>
                <p>1 Items</p>
                <p>Placed on 24-07-2025</p>
                <p>Total: GH₵ 52.66</p>
              </div>
            </div>
            <div className={Style.itemOrder}>
              <h2 className={Style.heading}>Items in your order</h2>
              <div>
                <Delivery>
                  <EachDeliver
                    state="Delivered"
                    bg=": rgba(14, 189, 14, 0.952)"
                    details={true}
                    action="See Status History"
                  />
                </Delivery>
              </div>
            </div>
            <div className={Style.paymentMethod}>
              <PaymentInformation header="Payment Information">
                <EachMethod header="Payment Method">
                  <p>Pay on delivery/Pick Up</p>
                </EachMethod>
                <EachMethod header="Payment Details">
                  <p>Items total: GH₵ 38.66</p>
                  <p>Delivery Fees: GH₵ 14.00</p>

                  <p style={{ opacity: '1', fontWeight: 'bolder' }}>
                    Total: GH₵ 52.66
                  </p>
                </EachMethod>
              </PaymentInformation>
              <PaymentInformation header="Delivery Information">
                <EachMethod header="Delivery Method">
                  <p>Pick-up Station</p>
                </EachMethod>
                <EachMethod
                  header="Pick-up Station Address
"
                >
                  <p>Jumia Pickup Station Sunyani</p>
                  <p>COCOBOD SUNYANI</p>
                  <p>POST OFFICE ROAD</p>
                  <p>Sunyani, Bono</p>

                  <p style={{ opacity: '1', fontWeight: 'bolder' }}>
                    Opening Hours:
                  </p>
                  <p>Mon-Fri 08:30 -17:30; Sat 09:00-12:00</p>
                  <Link style={{ color: 'blue', fontSize: '1.5rem' }}>
                    See Location
                  </Link>
                  <h3>Shipping Details</h3>
                  <p>Pickup Station.Fulfilled by Jumia</p>
                  <p>
                    <span>
                      Delivery between{' '}
                      <span
                        // style={{ opacity: '1', color: 'red' }}
                        className={Style.arrival}
                      >
                        01 August
                      </span>{' '}
                      and <span>06 August.</span>
                    </span>
                  </p>
                </EachMethod>
              </PaymentInformation>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PaymentInformation({ header, children }) {
  return (
    <div className={Style.payInfo1}>
      <h2 className={Style.payHead}>{header}</h2>
      <div className={Style.parentInfoBoard}>{children}</div>
    </div>
  );
}

function EachMethod({ header, children }) {
  return (
    <div className={Style.headerContent}>
      <h3>{header}</h3>
      {children}
    </div>
  );
}

function AddressBook() {
  return (
    <div className={Style.book}>
      <div className={Style.addressing}>
        <div className={Style.aBook}>
          <h2>Address Book</h2>
          <button>Address new address</button>
        </div>
        <div className={Style.newAddress}>
          <div className={Style.fitAddress}>
            <div>
              <h2>Aninakwa Desmond</h2>
              <p className={Style.nameDetails}>
                <span>Pentecost </span>
                <span>Methodist street</span>
                <span>Koforidua, Eastern</span>
              </p>
              <p className={Style.nameDetails}>+233 248490032</p>
              <p className={Style.default}>Default Address</p>
            </div>
            <div className={Style.bot}>
              <p>Set as Default</p>
              <FontAwesomeIcon icon={faPencil} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function NewsLetter() {
  return (
    <div className={Style.newLetter}>
      <div className={Style.letter}>
        <h2>Newsletter Preferences</h2>
        <div className={Style.preference}>
          <h3>Define your preferences</h3>
          <div>
            <Radio id="p1">I want to receive daily newsletters</Radio>
            <Radio id="p2">I don't want to receive daily newsletters</Radio>
          </div>
          <div className={Style.box}>
            <input type="checkbox" name="" id="checkbox" />
            <p>
              <label htmlFor="checkbox">
                I agree to Jumia’s Privacy and Cookie Policy. You can
                unsubscribe from newsletters at any time.
              </label>
              <span>I accept the Legal Terms</span>
            </p>
          </div>
          <button>save</button>
        </div>
      </div>
    </div>
  );
}

function Radio({ id, children }) {
  return (
    <p>
      <input type="radio" name="news" id={id} />
      <label htmlFor={id}>{children}</label>
    </p>
  );
}

function Pending() {
  return (
    <div className={Style.accountCheck}>
      <div className={Style.neat}>
        <h2>Pending Reviews ( 6 )</h2>
        <div className={Style.imaging}>
          <Delivery>
            <EachDeliver
              state="Delivered"
              bg=": rgba(14, 189, 14, 0.952)"
              action="Rate this product"
              rate={true}
            />
            <EachDeliver
              state="Delivered"
              bg=": rgba(14, 189, 14, 0.952)"
              action="Rate this product"
              rate={true}
            />
          </Delivery>
        </div>
      </div>
    </div>
  );
}

function Inbox() {
  return (
    <div className={Style.inbox}>
      <div className={Style.messages}>
        <h2>Inbox Messages</h2>
        <div className={Style.inboxCover}>
          <EachOrder date="31 July" title="Package delivered!">
            Package# JG-EDC-372825376-1957 is delivered. You can rate your
            product to let other people know about it. Not happy? You can return
            it within 15 days from now! Thank you for shopping on Jumia!
          </EachOrder>
          <EachOrder date="30 july" title="Ready for pickup">
            Your package(s) JG-EDC-372825376-1957 is ready for pickup from Jumia
            pickup station at Jumia Pickup Station Sunyani . You have 5 business
            days to pick it up. Please remember to bring the 52.66 GHS when
            collecting your package. Please check your order before leaving the
            station to ensure that it meets your expectations. Thank you for
            shopping on Jumia!
          </EachOrder>
          <EachOrder date="24 july" title="Confirmed">
            Your order 372825376 has been confirmed and is expected to be
            delivered between 01-Aug-2025 and 06-Aug-2025. Thank you for
            shopping on Jumia!
          </EachOrder>
        </div>
      </div>
    </div>
  );
}

function EachOrder({ date, title, children }) {
  return (
    <div className={Style.dMore}>
      <div className={Style.top}>
        <p>{date}</p>
        <button>See details</button>
      </div>
      <div className={Style.packaging}>
        <p>{title}</p>
        <p>{children}</p>
      </div>
      <div className={Style.productContainer}>
        <div>
          <img src="../../../public/images/bh-4.jpg" alt="images container" />
        </div>
        <div>
          <p>Wireless 2.4GHz Mice Rechargeable Mute</p>
        </div>
      </div>
    </div>
  );
}

function Orders({ vouchers, header, nav1, nav2, main, more, image, btext }) {
  const [receive, setRecieved] = useState(false);
  console.log(nav1, nav2);
  return (
    <div className={Style.accountCheck}>
      <div className={Style.neat}>
        <h2>{header}</h2>
        {nav1 && nav2 && (
          <div className={`${nav1 || nav2 ? Style.ordering : ''}`}>
            <h3
              style={
                !receive && (nav1 || nav2)
                  ? {
                      color: '#ff9a00',
                      borderBottom: '2px solid #ff9a00',
                      opacity: 0.8,
                    }
                  : {}
              }
              onClick={() => setRecieved(false)}
            >
              {nav1}
            </h3>
            <h3
              style={
                receive
                  ? {
                      color: '#ff9a00',
                      borderBottom: '2px solid #ff9a00',
                      opacity: 0.8,
                    }
                  : {}
              }
              onClick={() => setRecieved(true)}
            >
              {nav2}
            </h3>
          </div>
        )}

        {!vouchers ? (
          <div className={Style.imaging}>
            {!receive && (
              <Delivery>
                <EachDeliver
                  state="Delivered"
                  bg=": rgba(14, 189, 14, 0.952)"
                />
                <EachDeliver
                  state="Delivered"
                  bg=": rgba(14, 189, 14, 0.952)"
                />
              </Delivery>
            )}
            {receive && (
              <Cancelled>
                <EachDeliver
                  state="Cancelled - Payment unsuccessful"
                  bg="rgba(29, 28, 28, 0.5)"
                />
                <EachDeliver
                  state="Cancelled - Payment unsuccessful"
                  bg="rgba(29, 28, 28, 0.5)"
                />
              </Cancelled>
            )}
          </div>
        ) : (
          <div className={Style.vouchers}>
            <Vouchers main={main} more={more} image={image} btext={btext} />
          </div>
        )}
      </div>
    </div>
  );
}

function Vouchers({ more, main, image, btext = 'continue shopping' }) {
  return (
    <div className={Style.center}>
      <div className={Style.noItem}>
        <p>
          <FontAwesomeIcon icon={image} size="3x" />
        </p>
        <p>{main}</p>
        <p>{more}</p>
        <button>{btext}</button>
      </div>
    </div>
  );
}

function Delivery({ children }) {
  return <div className={Style.contained}>{children}</div>;
}

function Cancelled({ children }) {
  return <div className={Style.contained}>{children}</div>;
}

function EachDeliver({ state, bg, action = 'See details', rate, details }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();

  useEffect(() => {
    if (!searchParams.get('id')) return;
    console.log(searchParams.get('id'));
    // dispatch(setPath('custome'))
  }, [searchParams]);

  function updateUrl(id) {
    searchParams.set('id', id);
    setSearchParams(searchParams);
    const details = searchParams.get('id');
    dispatch(setPath(details));
  }
  return (
    <div className={Style.contain}>
      {details && (
        <div className={Style.deliver}>
          <div className={Style.containLeft}>
            <div>
              <p>Delivered</p>
              <p>non-returnable</p>
            </div>
            <p>On 31-07</p>
          </div>
          <div className={Style.containRight}>
            <button>Buy again</button>
          </div>
        </div>
      )}
      <div className={Style.headContained}>
        <div className={Style.imagebox} style={rate ? { width: '15%' } : {}}>
          <img src="../../../public/images/bh-4.jpg" alt="carImage" />
        </div>
        <div className={Style.more} style={rate ? { width: '85%' } : {}}>
          <div className={`${Style.message} ${rate ? Style.rate : ''}`}>
            <h3>Wireless 2.4GHz Mice Rechargeable Mute</h3>
            {!rate ? (
              <>
                <p className={Style.orderId}>Order 372825376</p>
                <p className={Style.size}>
                  <span>Size</span>: XXL
                </p>
                {!details ? (
                  <div>
                    <p
                      className={`${Style.recieved} `}
                      style={{ backgroundColor: bg }}
                    >
                      {state}
                    </p>
                    <p className={Style.date}>On 16-06</p>
                  </div>
                ) : (
                  <p>
                    <span style={{ fontSize: '1.5rem', opacity: 0.8 }}>
                      Quantity:
                    </span>
                    <span
                      style={{
                        fontSize: '2rem',
                        fontWeight: 'bolder',
                        opacity: '1.3',
                        color: 'black',
                      }}
                    >
                      1
                    </span>
                  </p>
                )}
              </>
            ) : (
              <div className={Style.order}>
                <p>Order nº: 372825376</p>
                <p>Delivered on 31-07-25</p>
              </div>
            )}
          </div>
          <p className={Style.all} onClick={(id) => updateUrl('1')}>
            {action}{' '}
          </p>
        </div>
      </div>
      {details && (
        <div className={Style.returnPolicy}>
          <p className={Style.policy}>
            <span>
              <FontAwesomeIcon icon={faRecycle} />
              The return period ended on (15-08-2025)
            </span>
            <span style={{ color: 'blue', cursor: 'pointer' }}>
              Access our Return Policy.
            </span>
          </p>
        </div>
      )}
    </div>
  );
}
function AccountInfo() {
  return (
    <div className={Style.account}>
      <h2>Account Overview</h2>
      <div className={Style.board}>
        <Insider header="Account details">
          <p>aninakwahdesmond3@gmail.com</p>
        </Insider>
        <Insider header="Address Book" icon={faPencil}>
          <p>Aninakwa Desmond</p>
          <p>Pentecost</p>
          <p>Methodist street</p>
          <p>Koforidua, Eastern</p>
          <p>+233 248490032</p>
        </Insider>
        <Insider header="JUMIA STORE CREDIT">
          <div>
            <p>
              <FontAwesomeIcon icon={faCreditCard} size="2x" /> Jumia store
              credit balance:GH₵ 0.00
            </p>
          </div>
        </Insider>
        <Insider header="Newsletter preferences">
          <div className={Style.news}>
            <p className={Style.text}>
              Manage your email communications to stay updated with the latest
              news and offers.
            </p>
            <button>Enter Newsletter preference</button>
          </div>
        </Insider>
      </div>
    </div>
  );
}

function Insider({ header, icon, children }) {
  const dispatch = useDispatch();
  function handlePath() {
    if (icon.iconName !== 'pencil') return;
    dispatch(setPath('editPersonalInfo'));
  }
  return (
    <div className={Style.content}>
      <div className={Style.head}>
        <h3>{header}</h3>
        <FontAwesomeIcon icon={icon} onClick={handlePath} />
      </div>
      <div className={Style.info}>
        <div className={Style.details}>{children}</div>
      </div>
    </div>
  );
}

function SideBar() {
  return (
    <div className={Style.sidebar}>
      <div className={Style.content}>
        <div className={Style.categories}>
          <Operation icon={faUser}>My jumia account</Operation>
          <Operation icon={faTruckFast}>orders</Operation>
          <Operation icon={faEnvelope}>inbox</Operation>
          <Operation icon={faSpinner}>pending review</Operation>
          <Operation icon={faTicket}>vouchers</Operation>
          <Operation icon={faHeart}>wishList</Operation>
          <Operation icon={faSellsy}>follow sellers</Operation>
          <Link to="/account/recently-viewed">
            <Operation icon={faEye}>recently viewed</Operation>
          </Link>
        </div>
        <div className={`${Style.categories} ${Style.padLeft}`}>
          <Link to="/account/management">
            <Operation>account management</Operation>
          </Link>
          <Link to="/account/payment">
            <Operation>payment settings</Operation>
          </Link>
          <Operation>address books</Operation>
          <Operation>newsletter reference</Operation>
          <Operation>close account</Operation>
        </div>
        <div className={Style.logout}>
          <button>logout</button>
        </div>
      </div>
    </div>
  );
}

function Operation({ icon, children }) {
  const dispatch = useDispatch();
  const { path } = useSelector((state) => state.customer);

  function handleSetPath() {
    dispatch(setPath(children));
  }
  return (
    <p
      onClick={handleSetPath}
      style={
        path === children
          ? { backgroundColor: 'rgba(128, 128, 128, 0.452)' }
          : {}
      }
    >
      <FontAwesomeIcon icon={icon} />
      <span>{children}</span>
    </p>
  );
}
export default Customer;
