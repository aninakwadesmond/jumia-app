import {
  faArrowAltCircleRight,
  faCheckCircle,
  faCheckDouble,
  faStar,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from 'react-router-dom';

import Style from './review.module.scss';

function Reviews() {
  return (
    <div className={Style.reviews}>
      <div className={Style.container}>
        <div className={Style.very}>
          <h2>Verified Customer Feedback</h2>
          <Link>
            <button>
              See all <FontAwesomeIcon icon={faArrowAltCircleRight} />
            </button>
          </Link>
        </div>
        <div className={Style.comment}>
          <div className={Style.ratings}>
            <h3>verified ratings (3)</h3>
            <div className={Style.value}>
              <div className={Style.count}>
                <h1>
                  <span>4</span>/5
                </h1>

                <StarRating />

                <p>3 verified ratings</p>
              </div>
            </div>
            <div className={Style.verifiedRating}>
              {Array.from({ length: 5 }, (_, index) => index + 1)
                .reverse()
                .map((el) => (
                  <Votes value={el} key={el} />
                ))}
            </div>
          </div>
          <div className={Style.message}>
            <div className={Style.content}>
              <h2>Comments from Verified Purchases (1)</h2>
              <StarRating />
              <p className={Style.text}>woow</p>
              <p className={Style.word}>perfect</p>

              <div className={Style.date}>
                <p>
                  <span>14-07-2025</span> <span>by Monica</span>
                </p>

                <div className={Style.checked}>
                  <FontAwesomeIcon icon={faCheckCircle} />
                  <span>Verified Purchase</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Votes({ value }) {
  return (
    <div className={Style.votes}>
      <div className={Style.vote}>
        <span>{value}</span>
        <span>
          <FontAwesomeIcon icon={faStar} />
        </span>
        <span> ( 1 ) </span>
        <div className={Style.measure}>
          <p></p>
        </div>
      </div>
    </div>
  );
}

function StarRating() {
  return (
    <div className={Style.stars}>
      {Array.from({ length: 5 }, (_, index) => index).map((el) => (
        <FontAwesomeIcon icon={faStar} />
      ))}
    </div>
  );
}

export default Reviews;
