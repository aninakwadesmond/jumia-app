import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Style from './input.module.scss';

function InputSubmit({
  width = 50,
  icon = faSearch,
  placeholder = 'Search products, brands and categories',
  bText = 'Search',
  transparent,
  button = true,
  bgColor,
}) {
  return (
    <div
      className={Style.input}
      style={{
        width: `${width}%`,
      }}
    >
      <p style={bgColor ? { backgroundColor: bgColor } : {}}>
        <input type="text" placeholder={placeholder} />

        <FontAwesomeIcon icon={icon} size="2x" />
      </p>
      {button && (
        <button style={{ backgroundColor: transparent ? 'none' : 'orange' }}>
          {bText}
        </button>
      )}
    </div>
  );
}

export default InputSubmit;
