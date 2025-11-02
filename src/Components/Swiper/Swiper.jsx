import { Swiper, SwiperSlide, useSwiper } from 'swiper/react';

import { Navigation, Autoplay, Pagination, EffectFade } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import Style from './swip.module.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowAltCircleLeft,
  faCircleRight,
} from '@fortawesome/free-solid-svg-icons';
import { useEffect, useState } from 'react';

function SwiperComponent({ children, Cards, preview = 1 }) {
  const [available, setAvailable] = useState(false);

  console.log('object', available);
  // useEffect(() => {}, [available]);

  return (
    <>
      {available && (
        <style>{`
        .swiper-button-${available}{
         display:none;  
        }
        `}</style>
      )}
      {}

      <Swiper
        className={Style.swipe}
        modules={[Autoplay, Navigation, Pagination, EffectFade]}
        navigation
        autoplay={{ delay: 10000, disableOnInteraction: false }}
        slidesPerView={preview}
        loop={false}
        // spaceBetween={2050}
        pagination={{ clickable: true }}
        // effect={'fade'}
        centeredSlides={false}
        onReachEnd={() => setAvailable(true)}
        onReachBeginning={() => console.log('object')}
        onLoadStart={() => console.log('object start')}
        onSlideChange={(change) => {
          if (change.isBeginning) {
            setAvailable('prev');
          } else if (change.isEnd) {
            setAvailable('next');
          } else {
            setAvailable('');
          }
        }}
        // onSlideChange={(swiper) => {
        //   if (swiper.isEnd) {
        //     setAvailable(true);
        //   }
        //   if (swiper.isBeginning) {
        //     console.log('first slide');
        //   }
        // }}
      >
        {Cards.map((card, index) => (
          <SwiperSlide className={Style.width} key={index}>
            {card}
          </SwiperSlide>
        ))}
        {/* <SliderNavigation /> */}
      </Swiper>
    </>
  );
}

function SliderNavigation() {
  const swipper = useSwiper();

  return (
    <div className={Style.navigationButton}>
      <button
        onClick={() => swipper.slidePrev()}
        style={{ backgroundColor: 'red' }}
      >
        <FontAwesomeIcon icon={faArrowAltCircleLeft} size="3x" color="red" />
        hello
      </button>
      <button onClick={() => swipper.slideNext}>
        <FontAwesomeIcon icon={faCircleRight} color="yellow" size="3x" />
        hi
      </button>
    </div>
  );
}

// const swiper = new Swiper('.swiper', {
//   on: {
//     slideChange: function () {
//       const isLastSlide = this.activeIndex === this.slides.length - 1;
//       if (isLastSlide) {
//         console.log('This is the last slide');
//       }
//     },
//   },
// });
// console.log(swiper);

export default SwiperComponent;
