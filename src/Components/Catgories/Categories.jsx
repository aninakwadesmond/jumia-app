import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Style from './categories.module.scss';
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
import { Account } from '../../Context/Account';
import { Parent } from '../../Context/Parent';

function Categories({ setCheck, check = false, style, setType, setDetails }) {
  // const [type, setType] = useState('');

  return (
    <Account.Provider value={{ setType, setDetails }}>
      <div
        className={`${Style.categories} ${style ? Style.absolute : ''}`}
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
      </div>
    </Account.Provider>
  );
}
function Category({ icon, children, check }) {
  // const { setType } = useContext(check ? Parent : Service);
  const { setType, setCheck, setDetails } = useContext(Account);

  function handleMouseOver(e) {
    setType(e.target.title);
    setDetails(true);
    console.log('start');
    // if (setDetails) {
    //   console.log('object');
    // }
  }
  return (
    <p title={children} onMouseEnter={(e) => handleMouseOver(e)}>
      <FontAwesomeIcon icon={icon} />
      {children}
    </p>
  );
}

export default Categories;
