import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Style from './button.module.scss';
import { faMinus, faPlus } from '@fortawesome/free-solid-svg-icons';

function Button({ left, right, count }) {
  return (
    <div className={Style.count}>
      <button
        onClick={left}
        style={{
          backgroundColor: count === 1 ? 'grey' : '',
          opacity: count === 1 ? 0.7 : '',
        }}
      >
        <FontAwesomeIcon icon={faMinus} size="1x" />
      </button>
      <span>{count}</span>
      <button onClick={right}>
        <FontAwesomeIcon icon={faPlus} size="1x" />
      </button>
    </div>
  );
}

export default Button;
