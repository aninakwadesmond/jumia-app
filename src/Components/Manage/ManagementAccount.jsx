import { faLock, faStar, faUser } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from 'react-router-dom';
import Style from './manage.module.scss';

function ManagementAccount() {
  return (
    <div className={Style.manage}>
      <div className={Style.account}>
        <div className={Style.header}>
          <Link>
            <FontAwesomeIcon icon={faStar} />
          </Link>
          <p>Hello Aninakwa Desmond</p>
        </div>
        <div className={Style.actions}>
          <ActionBox icon={faUser} head="Profile Details">
            <Link>Basic Details</Link>
            <Link>Edit phone number</Link>
          </ActionBox>
          <ActionBox icon={faLock} head="security settings">
            <Link>change password</Link>
            <Link>pin settings</Link>
            <Link style={{ color: 'red' }}>delete account</Link>
          </ActionBox>
        </div>
        <div className={Style.button}>
          <p>
            jumia <FontAwesomeIcon icon={faStar} />
          </p>
        </div>
      </div>
    </div>
  );
}

function ActionBox({ children, icon, head }) {
  return (
    <div className={Style.box}>
      <div className={Style.boxContent}>
        <div className={Style.accountProfile}>
          <FontAwesomeIcon icon={icon} />
          <p>{head}</p>
        </div>
        <div className={Style.accountLinks}>{children}</div>
      </div>
    </div>
  );
}

export default ManagementAccount;
