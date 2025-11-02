import { useContext, useEffect, useState } from 'react';
import Style from './root.module.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowAltCircleDown,
  faArrowAltCircleUp,
  faArrowDown,
  faArrowUp,
  faBook,
  faCarRear,
  faCashRegister,
  faCircleQuestion,
  faClose,
  faHeart,
  faHorseHead,
  faMessage,
  faNavicon,
  faPersonChalkboard,
  faSearch,
  faShoppingCart,
  faStarOfDavid,
  faUser,
} from '@fortawesome/free-solid-svg-icons';
import {
  Link,
  Outlet,
  redirect,
  useLocation,
  useNavigate,
  useSearchParams,
} from 'react-router-dom';
import InputSubmit from '../submit/InputSubmit';
import { Parent } from '../../Context/Parent';
import { faFirstOrder, faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import Dropdown from '../Dropdown/Dropdown';
import Landing from '../WelcomeLanding/Landing';
import Categories from '../Catgories/Categories';
import BrandHover from '../BrandsHover/BrandHover';
import { useDispatch, useSelector } from 'react-redux';
import { toggleHelp, toggleModal } from '../../StoreFeautres/Header';
import { setAsk } from '../../StoreFeautres/Help';
function RootNavigation({ topper }) {
  const [top, setTop] = useState(true);
  const [active, setActive] = useState(false);
  const [help, setHelp] = useState(false);
  const [check, setChecker] = useState(false);
  const [type, setType] = useState(false);

  useEffect(() => {
    if (!active | !help) return;
    setChecker(true);
    // setActive(false);
    // setHelp(false);
  }, [active, help]);

  return (
    <Parent.Provider
      value={{
        top,
        setTop,
        active,
        setActive,
        help,
        setHelp,
        check,
        setChecker,
        type,
        setType,
      }}
    >
      {top && topper && <TopLayer />}
      <Bar />
      <Header />
      <Outlet />
    </Parent.Provider>
  );
}

function TopLayer() {
  const [tras, setTrans] = useState(110);

  useEffect(() => {
    const id = setTimeout(() => {
      setTrans(0);
      console.log('clear', id);
    }, 2000);

    return function () {
      clearTimeout(id);
    };
  }, []);
  // useEffect(() => {
  //   const [count, setCount] = useState(0);
  // }, []);
  return (
    <div className={Style.top}>
      <div className={Style.contain}>
        <div className={Style.message}>
          <div style={{ transform: `translateX(${tras})` }}>
            <h2>Home makeover</h2>
            <p>
              up to <span>45% off</span>
            </p>
          </div>
        </div>
        <p>
          <span>call to order</span>
          <span className={Style.no}>024 849 0032</span>
        </p>
      </div>
    </div>
  );
}

function Bar() {
  return (
    <div className={Style.bar}>
      <div className={Style.content}>
        <p className={Style.sell}>
          <FontAwesomeIcon icon={faShoppingCart} />
          sell on jumia
        </p>
        <div>
          <p className={Style.jumia}>
            jumia
            <FontAwesomeIcon icon={faStarOfDavid} />
          </p>
          <p>
            <FontAwesomeIcon icon={faCashRegister} />
            pay
          </p>
          <p>
            <FontAwesomeIcon icon={faCarRear} />
            delivery
          </p>
        </div>
      </div>
    </div>
  );
}

function Header() {
  const { active, setActive, setTop, help, setHelp, setType, type } =
    useContext(Parent);
  const [check, setCheck] = useState(false);
  const [details, setDetails] = useState(false);

  const [openMenu, setMenu] = useState(false);

  const [activeClick, setActiveClick] = useState('');
  const [currentValue, setCurrentValue] = useState('');
  const [checker, setChecker] = useState('');
  const { accountOpen, openHelp } = useSelector((state) => state.header);

  function ShowCustomer() {
    setActive(false);
    setTop(false);
  }
  const { cart } = useSelector((state) => state.cart);
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  function handleSearchParams(id) {
    searchParams.set('id', id);
    setSearchParams(searchParams);
    console.log('yourId', id);
    dispatch(setAsk(id));
  }
  return (
    <div className={`${Style.container} `}>
      <div className={Style.head}>
        <p className={Style.naming} style={{ position: 'relative' }}>
          {/* <div className={Style.landing} style={{ flexDirection: 'column' }}> */}
          <FontAwesomeIcon
            icon={openMenu ? faClose : faNavicon}
            onClick={() => setMenu((prev) => !prev)}
          />
          {/* <p className={Style.land} style={{ width: '500%', zIndex: '2' }}>
              <Landing parent={true} />
            </p> */}
          {/* <Categories
              setCheck={setCheck}
              setType={setType}
              // style={true}
              check={true}
              type={true}
            /> */}
          {/* <Dropdown> */}

          {openMenu && (
            <>
              {' '}
              <Categories
                setCheck={setCheck}
                setType={setType}
                style={true}
                check={true}
                type={true}
                setDetails={setDetails}
              />
              {details && (
                <BrandHover setCheck={setCheck} type={type} position={true} />
              )}
              <span className={Style.arrow}></span>
            </>
          )}
          <Link to="" onClick={() => setTop((prev) => true)}>
            <span className={Style.text}>jumia</span>
          </Link>
          <span className={Style.icon}>
            <FontAwesomeIcon icon={faStarOfDavid} size="2x" />
          </span>
        </p>
        <InputSubmit />
        <div id="account" className={Style.accountDot}>
          <div className={Style.account}>
            <LastAction
              icon={<FontAwesomeIcon icon={faUser} />}
              text={
                JSON.parse(localStorage.getItem('user')).name.split(' ')[1] ||
                'Account'
              }
              drop={true}
              actives={active}
              setActives={setActive}
              setActiveCheck={setActiveClick}
              currentActive={activeClick}
              keyValue={1}
              currentValue={currentValue}
              setCurrentValue={setCurrentValue}
              setChecker={setChecker}
            />
            {accountOpen && (
              <Dropdown active={active} setActive={setActive}>
                <Link to="login">
                  <button>Sign up</button>
                </Link>
                <Link to="customer" onClick={ShowCustomer}>
                  <p>
                    <FontAwesomeIcon icon={faPersonChalkboard} size="1.9x" />
                    <span>my account</span>
                  </p>
                </Link>
                <p>
                  <FontAwesomeIcon icon={faCarRear} size="1.9x" />
                  <span>orders</span>
                </p>
                <p>
                  <FontAwesomeIcon icon={faHeart} size="1.9x" />
                  <span>wishList</span>
                </p>
              </Dropdown>
            )}
          </div>
          <div className={Style.account}>
            <LastAction
              icon={<FontAwesomeIcon icon={faCircleQuestion} />}
              text="Help"
              drop={true}
              actives={help}
              setActives={setHelp}
              // setActiveCheck={setActive}
              setActiveCheck={setActiveClick}
              currentActive={activeClick}
              keyValue={2}
              currentValue={currentValue}
              setCurrentValue={setCurrentValue}
              setChecker={setChecker}
            />
            {openHelp && (
              <Dropdown
                width={200}
                keyValue={2}
                active={active}
                setActive={setActive}
              >
                <Link to="/help">
                  <p onClick={() => handleSearchParams(0)}>
                    <span>help center</span>
                  </p>
                </Link>

                <Link to="/help">
                  <p onClick={() => handleSearchParams(1)}>
                    <span>place an order</span>
                  </p>
                </Link>
                <Link to="/help">
                  <p onClick={() => handleSearchParams(2)}>
                    <span>pay for your order</span>
                  </p>
                </Link>
                <Link to="/help">
                  <p onClick={() => handleSearchParams(3)}>
                    <span>track your order</span>
                  </p>
                </Link>
                <Link to="/help">
                  <p onClick={() => handleSearchParams(4)}>
                    <span>cancel an order</span>
                  </p>
                </Link>
                <Link to="/help">
                  <p onClick={() => handleSearchParams(5)}>
                    <span>create a return </span>
                  </p>
                </Link>

                <button>
                  <FontAwesomeIcon icon={faMessage} />
                  <span>Live chat</span>
                </button>
                <button
                  style={{
                    backgroundColor: 'transparent',
                    color: 'green',
                    border: '1px solid rgba(0, 128, 0, 0.404)',
                  }}
                >
                  <FontAwesomeIcon icon={faWhatsapp} />
                  <span>WhatsApp</span>
                </button>
              </Dropdown>
            )}
          </div>
          <div className={Style.cartCheck}>
            <Link to="cart" onClick={() => setTop((prev) => false)}>
              <LastAction
                icon={<FontAwesomeIcon icon={faShoppingCart} />}
                text="cart"
              />
              {cart.length > 0 && (
                <span className={Style.span}>{cart.length}</span>
              )}
            </Link>
          </div>
        </div>

        {/* <div>
          <p>
            <span>
              <FontAwesomeIcon icon={faCircleQuestion} />
            </span>
            <span>Help</span>
            <span>
              <FontAwesomeIcon icon={faArrowDown} />
            </span>
          </p>
        </div> */}
        {/* <div>
          <span>
            <FontAwesomeIcon icon={faShoppingCart} />
          </span>
          <span></span>
        </div> */}
      </div>
    </div>
  );
}

function LastAction({
  icon,
  text,
  drop,
  actives,
  setActives,
  keyValue,
  setActiveCheck,
  currentActive,
  currentValue,
  setCurrentValue,
  setChecker,
}) {
  const { active, help } = useContext(Parent);
  // const [current, setCurrent] = useState(false);
  // const [currentValue, setCurrentValue] = useState('');
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const { accountOpen, openHelp } = useSelector((state) => state.header);
  useEffect(() => {
    setOpen((prev) => currentValue === currentActive && !prev);
  }, [currentValue, currentActive]);

  function handleSwitchModal(e) {
    console.log(keyValue, text);
    if (keyValue === 1) {
      dispatch(toggleModal());
    }
    if (keyValue === 2) {
      dispatch(toggleHelp());
      console.log(openHelp);
    }
    setCurrentValue(keyValue);
    // console.log(currentValue, keyValue, currentActive);

    // setCurrentValue(keyValue);
    // setActiveCheck(keyValue);
    // setChecker(text);
    // if (open) {
    //   setActiveCheck('');
    // }
  }

  function handleChange(e) {
    e.preventDefault();
    setActives((prev) => {
      return !prev;
    });
    console.log(e.target.closest('#account'));
  }
  return (
    <div
      className={Style.actions}
      onClick={(e) => handleSwitchModal(e)}
      style={actives ? { backgroundColor: 'silver' } : {}}
    >
      <p>
        <span className={Style.icon}>{icon}</span>
        <span className={Style.account}>{text}</span>
        {drop && (
          <span className={Style.down}>
            <FontAwesomeIcon
              icon={
                currentValue === keyValue && (accountOpen || openHelp)
                  ? faArrowUp
                  : faArrowDown
              }
            />
          </span>
        )}
      </p>
    </div>
  );
}

// function Dropdown({ children, width }) {
//   return (
//     <div className={Style.dropdown} style={width ? { width: `${width}%` } : {}}>
//       {children}
//     </div>
//   );
// }
export default RootNavigation;
