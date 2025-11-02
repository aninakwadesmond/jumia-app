// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Navigation, Autoplay, Pagination } from 'swiper/modules';
// // import 'swiper/css';
// // import 'swiper/css/pagination';
// // import 'swiper/css/navigation';
// // import 'swiper/css/autoplay';

import SwiperComponent from '../Swiper/Swiper';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Style from './land.module.scss';
import {
  faBaby,
  faCar,
  faEnvelope,
  faGamepad,
  faGlobe,
  faHeart,
  faLaptop,
  faMobilePhone,
  faPersonDress,
  faPersonHalfDress,
  faPlane,
  faPlug,
  faSearch,
  faShoePrints,
  faSquarePhoneFlip,
  faStarOfLife,
  faStopCircle,
  faStore,
} from '@fortawesome/free-solid-svg-icons';
import { Service } from '../../Context/Services';
import { useContext, useState } from 'react';
import { faSellcast } from '@fortawesome/free-brands-svg-icons';
import Categories from '../Catgories/Categories';
import BrandHover from '../BrandsHover/BrandHover';
function Landing({ parent }) {
  const [type, setType] = useState('');
  const [check, setCheck] = useState(false);
  const [details, setDetails] = useState(false);
  return (
    <Service.Provider
      value={{ type, setType, check, setCheck, setDetails, details }}
    >
      <div className={Style.container}>
        <div className={Style.grid}>
          {/* <div
            className={Style.categories}
            onMouseEnter={() => setCheck(true)}
            onMouseLeave={() => setCheck(false)}
          >
            <div>
              <Category icon={faStopCircle}>SuperMarket</Category>
              <Category icon={faMobilePhone}>Phone & tablet</Category>
              <Category icon={faHeart}>Health</Category>
              <Category icon={faPersonDress}>Beauty</Category>
              <Category icon={faStarOfLife}>Home & offices</Category>
              <Category icon={faSquarePhoneFlip}>Appliance</Category>
              <Category icon={faPlug}>Electronics</Category>
              <Category icon={faLaptop}>Computer</Category>
              <Category icon={faPersonHalfDress}>fashion</Category>
              <Category icon={faShoePrints}>Sporting Goods</Category>
              <Category icon={faBaby}>Baby products</Category>
              <Category icon={faGamepad}>Gaming</Category>
              <Category icon={faSearch}>other categories</Category>
            </div>
          </div> */}
          <Categories
            setCheck={setCheck}
            setType={setType}
            // setDetails={setDetails}
            setDetails={setDetails}
          />
          {/* <div className={Style.contentHover}>
            <div className={Style.brands}> */}
          {check ? (
            // <div className={Style.contentHover}>
            //   <div
            //     className={Style.brands}
            //     onMouseEnter={() => setCheck(true)}
            //     onMouseLeave={() => setCheck(false)}
            //   >
            //     <div className={Style.branding}>
            //       {Array.from({ length: 6 }, (_, index) => index + 1).map(
            //         (el) => (
            //           <Brands title={type} />
            //         )
            //       )}
            //     </div>
            //   </div>
            // </div>
            <BrandHover setCheck={setCheck} type={type} />
          ) : (
            !parent && (
              <div className={Style.image}>
                {/* <Card /> */}
                <SwiperComponent
                  Cards={[
                    <Card src="../../../public/images/swipe1.gif" />,
                    <Card src="../../../public/images/j1.webp" />,
                    <Card src="../../../public/images/gif3.gif" />,
                    <Card src="../../../public/images/gif4.gif" />,
                    <Card src="../../../public/images/gif5.gif" />,
                    <Card src="../../../public/images/gif2.gif" />,
                    // <Card src="../../../public/images/gif1.gif" />,
                    // <Card src="../../../public/images/gif5.gif" />,
                    // <Card src="../../../public/images/gif1.gif" />,
                    // <Card src="../../../public/images/j1.gif" />,
                  ]}
                ></SwiperComponent>
              </div>
            )
          )}
          {/* </div>
          </div> */}
          {!parent && (
            <div className={Style.others}>
              <div className={Style.box1}>
                <About image={faCar} header="jumia delivery">
                  Send parcel easily
                </About>
                <About image={faSellcast} header="Sell on jumia">
                  Make more money
                </About>
                <About image={faGlobe} header="Track your order">
                  Stay up to date
                </About>
              </div>
              <div className={Style.box2}>
                <div className={Style.content}>
                  <div>
                    <p>
                      <span>home</span>
                      <span>make</span>
                      <span>over</span>
                    </p>
                    <p className={Style.pad}>up to 45% off</p>
                    <p className={Style.plane}>
                      <FontAwesomeIcon icon={faPlane} size="2x" />
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Service.Provider>
  );
}

function Category({ icon, children }) {
  const { setType } = useContext(Service);
  return (
    <p
      title={children}
      onMouseEnter={(e) => {
        setType(e.target.title);
      }}
    >
      <FontAwesomeIcon icon={icon} />
      {children}
    </p>
  );
}

function Card({ src }) {
  return (
    // <div className={Style.card}>
    //   {/* <div className= {Style.heroDiv}}>
    //       <h3>
    //         <span>Global favourite</span> <span>Now on Express</span>
    //       </h3>
    //       <p className={Style.but}>10% at checkout</p>
    //       <p className={Style.text}> t & c's apply</p>
    //     </div>
    //   </div>
    //   <div className={Style.imageSection {Style.heroDiv}}>
    //     <div>
    //       <img src="../../../public/images/bh-4.jpg" alt="image" />
    //     </div>
    //     <button>Shop now</button>
    //   </div> */}
    //   <div className={Style.imageSection} style={{ backgroundColor: 'green' }}>
    //     <div className={Style.imageBox}>
    //       <img
    //         src="../../../public/images/bh-3.jpg"
    //         alt="image"
    //         className={Style.imageChange}
    //       />
    //     </div>
    //     <button>Shop now</button>
    //   </div>
    // </div>

    <div className={Style.containedImage}>
      <img src={src} alt="images-contains" className={Style.imaging} />
    </div>
  );
}

function About({ image, header, children }) {
  return (
    <div className={Style.about}>
      <div className={Style.content}>
        <FontAwesomeIcon icon={image} size="3x" />
        <p>
          <span className={Style.header}>{header}</span>
          <span>{children}</span>
        </p>
      </div>
    </div>
  );
}

// function Brands({ title }) {
//   return (
//     <div className={Style.brand}>
//       <h3>{title}</h3>
//       <div>
//         <span>smartphone</span>
//         <span>andriod</span>
//         <span>ios apple</span>
//         <span>Basic phone</span>
//         <span>5G mobile</span>
//       </div>
//     </div>
//   );
// }

export default Landing;
