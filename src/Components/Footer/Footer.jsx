import {
  faAppleAlt,
  faCameraAlt,
  faCarOn,
  faEnvelope,
  faHandHoldingDollar,
  faIcons,
  faMessage,
  faMobileAndroid,
  faMoneyBillTransfer,
  faPhoneSquare,
  faSimCard,
  faStarOfDavid,
} from '@fortawesome/free-solid-svg-icons';
import {
  faCcMastercard,
  faCcVisa,
  faFacebook,
  faInstagram,
  faPaypal,
  faTelegram,
  faTwitter,
} from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import InputSubmit from '../submit/InputSubmit';
import Style from './footer.module.scss';

function Footer({ width }) {
  return (
    <div style={width ? { width: `${width}%` } : {}}>
      <div className={Style.footer}>
        <div className={Style.content}>
          <div className={Style.companyName}>
            <h1>Jumia</h1>
            <FontAwesomeIcon icon={faStarOfDavid} spin size="3x" />
          </div>
          <div className={Style.details}>
            <h4>new to jumia ? </h4>
            <p>
              Subscribe to our newsletter to get updates on our latest offers!
            </p>
            <InputSubmit
              width={100}
              icon={faEnvelope}
              placeholder="Enter E-mail Address"
              bText="submit"
              transparent={true}
            />
            <p className={Style.check}>
              <input type="checkbox" id="check" />
              <p>
                <label for="check">
                  I agree to Jumia’s Privacy and Cookie Policy. You can
                  unsubscribe from newsletters at any time.
                </label>
              </p>
            </p>
            <p style={{ marginLeft: '3rem' }}>I accept the Legal Terms</p>
          </div>
          <div className={Style.more}>
            <div className={Style.app}>
              <span>
                <FontAwesomeIcon icon={faPhoneSquare} size="5x" />
              </span>
              <p>
                <span className={Style.text}>download jumia free apps</span>
                <span className={Style.message}>
                  Get access to exclusive offers!
                </span>
              </p>
            </div>
            <div className={Style.apple}>
              <div>
                <span>
                  <FontAwesomeIcon icon={faAppleAlt} size="2x" />
                </span>
                <p>
                  <span className={Style.topic}>downlaod on the </span>
                  <span>app store</span>
                </p>
              </div>
              <div>
                <span>
                  <FontAwesomeIcon icon={faCameraAlt} size="2x" />
                </span>
                <p>
                  <span className={Style.topic}>Get it on </span>
                  <span>Google Play</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={Style.footInfo}>
        <div className={Style.container}>
          <div className={Style.layer}>
            <div className={Style.help}>
              <div>
                <h3>Need help?</h3>
                <span>Chat with us</span>
                <span>Help Center</span>
                <span>Contact us</span>
              </div>
              <div>
                <h3>USEFUL LINKS</h3>
                <span>Service Centers</span>
                <span>How to buy on Jumia</span>
                <span>Delivery timelines and fees</span>
                <span>How to return a product on Jumia s</span>
                <span>Corporate and Bulk Purchases</span>
                <span>Report a Product</span>
                <span>Dispute Resolution Policy</span>
                <span>Returns & Refund terms and condition</span>
              </div>
            </div>
            <div>
              <h3>ABOUT JUMIA GHANA About us</h3>
              <span>Jumia careers</span>
              <span>Terms and Conditions</span>
              <span>Jumia Payment Information </span>
              <span>Guidelines</span>
              <span>Black Friday</span>
              <span>Jumia Store Credit Terms & </span>
              <span>Conditions</span>
              <span>Privacy Notice</span>
              <span>Cookie Notice</span>
              <span>Ship your products with Jumia</span>
              <span>Flash Sales</span>
              <span>Official Stores</span>
            </div>
            <div>
              <h3>MAKE MONEY WITH JUMIA</h3>
              <span>Sell on Jumia</span>
              <span>Vendor Hub</span>
              <span>Service charges</span>
              <span>Become a Sales Consultant</span>
            </div>
            <div>
              <h3>JUMIA INTERNATIONAL</h3>
              <div>
                <span>Algerie</span>
                <span>Côte d'Ivoire</span>
                <span>Egypt a</span>
                <span>Kenya</span>
                <span>Maroc</span>
                <span>Nigeria</span>
                <span>Senegal</span>
                <span>Uganda</span>
              </div>
            </div>
          </div>
        </div>
        <div className={Style.social}>
          <div>
            <div>
              <h2>Join us on </h2>
              <p>
                <FontAwesomeIcon icon={faFacebook} size="2x" />
                <FontAwesomeIcon icon={faInstagram} size="2x" />
                <FontAwesomeIcon icon={faTwitter} size="2x" />
                <FontAwesomeIcon icon={faTelegram} size="2x" />
              </p>
            </div>
            <div>
              <h2>payment methods </h2>
              <p>
                <FontAwesomeIcon icon={faHandHoldingDollar} size="2x" />
                <FontAwesomeIcon icon={faCcVisa} size="2x" />
                <FontAwesomeIcon icon={faCcMastercard} size="2x" />
                <FontAwesomeIcon icon={faSimCard} size="2x" />
              </p>
            </div>
          </div>
          <p class={Style.method}>
            <span className={Style.pay}>
              <FontAwesomeIcon icon={faPaypal} />
              pay
            </span>
            <span>
              <FontAwesomeIcon icon={faCarOn} />
              delivery
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Footer;
