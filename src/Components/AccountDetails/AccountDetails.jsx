import {
  faCaretDown,
  faExclamationCircle,
  faStar,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import Style from './Account.module.scss';
import { faPaypal } from '@fortawesome/free-brands-svg-icons';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import Dropdown from '../Dropdown/Dropdown';
function AccountDetails() {
  return (
    <div className={Style.accountShield}>
      <Navigation />
      <PathContainer />
      <Details />
      <AccountFooter />
    </div>
  );
}

function AccountFooter() {
  return (
    <div className={Style.accountFooter}>
      <div className={Style.links}>
        <Link>About</Link>
        <Link>faq</Link>
        <Link>contact us</Link>
        <Link>T&C</Link>
        <Link>Privacy Policy</Link>
      </div>
      <p className={Style.copy}>
        &copy; <span>2025 Jumia. All Rights Reserved.</span>
      </p>
    </div>
  );
}

function Details() {
  return (
    <div className={Style.details}>
      <div className={Style.contained}>
        <p className={Style.prev}>PREVIOUSLY USED PAYMENT METHODS</p>
        <div className={Style.mtn}>
          <p className={Style.pay}>
            <FontAwesomeIcon icon={faPaypal} /> <span> MTN XXXX-0032</span>
          </p>
          <button>Delete</button>
        </div>
        <p className={Style.prev}>
          <FontAwesomeIcon icon={faExclamationCircle} />
          <span>
            You cannot add a payment method here. You can add it during a
            purchase.
          </span>
        </p>
      </div>
    </div>
  );
}

function PathContainer() {
  return (
    <div className={Style.path}>
      <div>
        <p style={{ color: 'blue' }}>Account</p>
        <FontAwesomeIcon icon="faArrowRight" />
        <p>Payment settings</p>
      </div>
    </div>
  );
}

function Navigation() {
  const [open, setOpen] = useState(false);
  const [setting, setSetting] = useState(false);

  return (
    <div className={Style.nav}>
      <div className={Style.navContainer}>
        <div className={Style.navContent}>
          <h2>
            jumia <FontAwesomeIcon icon={faStar} />
          </h2>
          <p
            onClick={() => setOpen((prev) => !prev)}
            style={{ position: 'relative', cursor: 'pointer' }}
          >
            Transaction <FontAwesomeIcon icon={faCaretDown} />
            {open && (
              <Dropdown>
                <p>Hello</p>
              </Dropdown>
            )}
          </p>
          <p
            onClick={() => setSetting((prev) => !prev)}
            style={{ position: 'relative', cursor: 'pointer' }}
          >
            settings <FontAwesomeIcon icon={faCaretDown} />
            {setting && (
              <Dropdown>
                <p>Hello</p>
              </Dropdown>
            )}
          </p>
        </div>
        <div className={Style.row}>
          <p>Account</p>
          <p>logout</p>
        </div>
      </div>
    </div>
  );
}

export default AccountDetails;
