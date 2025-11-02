import {
  faArrowRight,
  faBagShopping,
  faCancel,
  faCarBurst,
  faCarSide,
  faHandHoldingDollar,
  faHouse,
  faMessage,
  faMinus,
  faPaperPlane,
  faPhoneFlip,
  faPlus,
  faRecycle,
  faStar,
  faUser,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import Style from './help.module.scss';
import { faCcPaypal, faSearchengin } from '@fortawesome/free-brands-svg-icons';
import InputSubmit from '../submit/InputSubmit';
import { Link } from 'react-router-dom';
import { useContext, useEffect, useReducer, useState } from 'react';
import { Helper } from '../../Context/Helper';
import Footer from '../Footer/Footer';
import { useSelector } from 'react-redux';

const initialState = {
  open: false,
  query: 'payments',
  checkModal: '',
  ask: 0,
};

function reducer(state, action) {
  switch (action.type) {
    case 'modal':
      return { ...state, open: !state.open };
    case 'query':
      return { ...state, query: action.payload };
    case 'checkModal':
      return { ...state, checkModal: action.payload };
    case 'ask':
      return { ...state, ask: action.payload };
  }
}

function Help() {
  const [{ open, query, checkModal, ask }, dispatch] = useReducer(
    reducer,
    initialState
  );
  return (
    <Helper value={{ open, query, dispatch, checkModal, ask }}>
      <div className={Style.headContain}>
        <div className={Style.headContent}>
          <HeaderHelps />
        </div>
        <div className={Style.Main}>
          <InputSubmit
            placeholder="Type keyword like 'return'"
            button={false}
            bgColor="#fff"
          />
          <HelpDesk />
          <TalkToAgents />
        </div>
      </div>
      <div style={{ width: '100%' }}>
        <Footer />
      </div>
    </Helper>
  );
}

function TalkToAgents() {
  return (
    <div className={Style.agents}>
      <h2 className={Style.talk}>Talk to an Agent</h2>
      <div className={Style.talks}>
        <Connect icon={faMessage} top="-15%" right="0%">
          <span>Live Chat</span>
          <span>
            We are available Monday-Friday between 8am to 8pm and on Saturday
            from 9am to 8pm
          </span>
        </Connect>
        <Connect icon={faPhoneFlip} top="10%" right="50%">
          <span>Call our team</span>
          <span>
            We are available Monday to Friday between 8am to 8pm and on holidays
            from 9am to 5pm
          </span>
        </Connect>
      </div>
    </div>
  );
}

function Connect({ icon, children, top, right }) {
  return (
    <div className={Style.connect}>
      <div className={Style.addJumiaIcon}>
        <FontAwesomeIcon icon={icon} />
        <FontAwesomeIcon
          icon={faStar}
          className={Style.absolute}
          style={{ top: top, right: right }}
        />
      </div>
      <p className={Style.talk}>{children}</p>
    </div>
  );
}

function HelpDesk() {
  const { query, dispatch, ask } = useContext(Helper);
  return (
    <div className={Style.gridContainer}>
      <div className={Style.helpContent}>
        <Command icon={faCarSide} text="Payments" />
        <Command icon={faCcPaypal} text="Vouchers" />
        <Command icon={faCarBurst} text="delivery" />
        <Command icon={faRecycle} text="return & refund" />
        <Command icon={faHouse} text="products" />
        <Command icon={faUser} text="accounts" />
        <Command icon={faPaperPlane} text="jumia Express" />
        <Command icon={faHandHoldingDollar} text="sell on jumia" />
      </div>
      <div className={Style.commandOpen}>
        {!ask && <ShowCurrentCommand />}
        {ask === 1 && <PlaceOrdering />}
        {ask === 2 && <PayForYourOrder />}
        {ask === 3 && <TrackOrdering />}
        {ask === 4 && <CancelOrder />}
        {ask === 5 && <ReturnOrder />}
        {/*  */}
        {/*  */}
        {/*  */}
      </div>
    </div>
  );
}

function ReturnOrder() {
  return (
    <div className={Style.returnOrdering}>
      <div className={Style.contentOrder}>
        <div className={Style.headContents}>
          <h2>How to create a return request</h2>
          <div className={Style.videoContainer}>
            <video controls loop poster="../../../public/images/swipe1.gif">
              <source src="../../../public/images/return1.mp4" />
            </video>
          </div>
          <p>
            If you're not satisfied with your purchase, Jumia makes it easy for
            you to return your items and receive a refund. To create a return,
            simply follow these easy steps. All items must be in their original
            condition and packaging to be eligible for a return. Remove any
            passwords from devices being returned, otherwise, the return will be
            invalid.
          </p>
          <p className={Style.mainText}>Return policy guidelines</p>
          <ul>
            <li>
              You can initiate a return within 15 days for eligible items if you
              receive a wrong, damaged, defective, or counterfeit item.
            </li>
            <li>
              When returning an item, keep all seals, tags and accessories
              intact and ensure the item is in its original packaging.
            </li>
            <li>
              Remove any passwords from devices being returned, otherwise the
              return will be invalid.
            </li>
            <li>
              You can request a return if you have changed your mind about an
              item, but some items (e.g. swimwear, underwear, cosmetics, food
              supplements) cannot be returned for hygiene and security reasons.
            </li>
          </ul>
          <p>
            Please note that items must meet Jumia's return policy guidelines to
            be eligible for a refund. Jumia is committed to accepting returned
            products in line with applicable consumer protection legislation and
            guidelines.
          </p>
          <p className={Style.mainText}>Initiate your return.</p>
          <div className={Style.steps}>
            <p>
              <span>Step 1:</span> Log in to your Jumia account and go to
              "ORDERS".
            </p>
            <p>
              <span>Step 2:</span> Click on the order of the item(s) you want to
              return.
            </p>
            <p>
              <span>Step 3:</span> Choose the item you want to return and Click
              on "See Details".
            </p>
            <p>
              <span>Step 4:</span> Select the item(s) you want to return and
              provide a reason for the return. Give more details to help us
              understand the issue and click "NEXT".
            </p>
            <p>
              <span>Step 5:</span> Select the nearest Jumia pickup station to
              drop off your item and click "SELECT STATION".
            </p>
            <p>
              <span>Step 6:</span> Choose your preferred refund method and click
              "NEXT".
            </p>
            <p>
              <span>Step 7:</span> Review your information and submit your
              return request.
            </p>
            <p>
              You will receive confirmation of return creation via email and on
              your app inbox
            </p>
          </div>
          <p className={Style.mainText}>
            If your return request is validated, which will take 8-13 business
            days, our refund timelines will be as follows: Please note that:
          </p>
          <p>
            If you made payment for your order using the bank transfer option,
            your refund will be processed directly into the bank account
            provided. It may take up to 8 business days for your bank to credit
            the refund amount to your account.
          </p>
          <p>
            If you made payment with your card, your refund will be processed
            into the bank card. it may take up to 7 - 15 business days for your
            bank to credit the refund amount to your account.
          </p>
          <p>
            If you have chosen a voucher as your refund method, your refund
            voucher will be processed immediately and you will receive an e-mail
            with your voucher code.
          </p>
        </div>
      </div>
    </div>
  );
}

function CancelOrder() {
  return (
    <div className={Style.cancelyourOrder}>
      <div className={Style.cancelContain}>
        <h2>To cancel an item or an order</h2>
        <p>Contact Customer Support on 0302740642 </p>
        <p>
          <span>Note:</span> You can only cancel an item or an order before it
          is shipped. Once your order has been shipped, it cannot be canceled by
          our customer service agents.
        </p>
        <p>
          If your order was prepaid, please note that the refund processing time
          may vary depending on the payment method:
        </p>
        <ul>
          <li>
            If payment was made by <span>card or bank transfer</span>card or
            bank transfer, your refund will be processed within 24 hours, and it
            may take 7 -15 business days for the refund to reflect in your
            account depending on your bank.
          </li>
          <li>
            If payment was made using <span>Jumia store credit</span> , the
            refund will be credited to the primary source within 24 business
            hours.
          </li>
          <li>
            If payment was made using <span>Mobile Money</span> , the refund
            will be credited to your Mobile Money account within 24 - 48
            business hours.
          </li>
          <li>
            If payment was made with a <span>refund voucher</span>, your voucher
            will be reactivated within 24 hours for reuse.
          </li>
        </ul>
        <p>Thank you for shopping with us.</p>
      </div>
    </div>
  );
}
function PayForYourOrder() {
  return (
    <div className={Style.payforyourorder}>
      <div className={Style.yourOrder}>
        <YourOrder header="How to pay for your order" gap={2} font={2.5}>
          <p>
            Jumia offers multiple payment options. Pay for the item on delivery
            by using your card, bank transfer, or USSD via our JumiaPay secure
            platform. You can also pay for your order using a voucher.
          </p>
        </YourOrder>
        <YourOrder header="Option 1: Pay On Delivery" gap={0.5} font={2}>
          <p>
            You can pay for your orders upon delivery in a variety of ways to
            accommodate your needs. Choose to pay in cash, or opt for a
            credit/debit card or USSD via our JumiaPay secure platform.
          </p>
        </YourOrder>
        <YourOrder header="Option 2: JumiaPay" gap={0.5} font={2}>
          <p>
            You can securely pay for your order on Jumia using Mastercard, Visa
            cards, Mobile Money, or card payment.
          </p>
        </YourOrder>
        <YourOrder header="Option 3: Vouchers" gap={0.5} font={2}>
          <p>You can pay for your orders using a voucher code.</p>
          <p>
            Choose the one that works best for you for a hassle-free shopping
            experience.
          </p>
        </YourOrder>
        <YourOrder
          header="Paying for Your Jumia Order - A Step by Step Guide"
          gap={1}
          font={2}
        >
          <p>
            At Jumia, we aim to make the process of paying for your orders as
            simple and seamless as possible. We offer a variety of payment
            methods to suit your needs, including online payment, cash on
            delivery (COD), and payment at delivery.
          </p>
        </YourOrder>
        <YourOrder header="Step 1:" gap={1} font={2} span="Place your order">
          <ul>
            <li>
              Browse the Jumia website and select the items you'd like to
              purchase
            </li>
            <li>Add the items to your cart and proceed to checkout</li>
            <li>Review your order details and make any necessary changes</li>
          </ul>
        </YourOrder>
        <YourOrder
          header="Step 2:"
          gap={1}
          font={2}
          span="Choose your payment method"
        >
          <p>
            Select your preferred payment method from the options available:
          </p>
          <ul>
            <li>
              Online Payment: Pay using your credit/debit card, or online
              banking.
            </li>
            <li>
              Pay on Delivery: Choose to pay in cash or with a credit/debit
              card, or Mobile money (USSD) when your order is delivered to you.
            </li>
            <li> Voucher Code: Apply a voucher code for payment.</li>
          </ul>
        </YourOrder>
        <YourOrder
          header="Step 3:"
          gap={1}
          font={2}
          span="Complete your payment

"
        >
          <p>
            Follow the instructions provided for your chosen payment method to
            complete the payment process ".
          </p>
          <ul>
            <li>
              If you've chosen online payment, you'll be redirected to a secure
              payment page where you can enter your payment details For payment
              upon delivery, it includes cash on delivery, Mobile Money, and
              credit/debit card payment, simply wait for your order to be
              delivered and choose your preferred payment method.
            </li>
            <li>
              To pay with a voucher code for your order, follow the steps below:
              <ul>
                <li>
                  Add items to your cart and proceed to the "Checkout Page."
                </li>
                <li>
                  Enter your voucher code in the " Voucher" field under the
                  "Payment Method" section.
                </li>
                <li> Apply the voucher by clicking "APPLY"</li>
              </ul>
            </li>
            {/* <li> Voucher Code: Apply a voucher code for payment.</li> */}
          </ul>
        </YourOrder>
        <YourOrder
          header="Step 4:"
          gap={1}
          font={2}
          span="  Confirm your payment"
        >
          <p>
            Once your payment is complete, you'll receive an order confirmation
            email
          </p>
          <ul>
            <li>
              If you've chosen online payment, the payment confirmation page
              will also display your payment details.
            </li>
          </ul>
          <p>We hope this guide has been helpful. Happy shopping!</p>
        </YourOrder>
      </div>
    </div>
  );
}

function YourOrder({ header, children, gap, font, span }) {
  return (
    <div className={Style.yourOrderMessage} style={{ gap: `${gap}rem` }}>
      <h2 style={{ fontSize: `${font}rem` }}>
        {header} {span && <span style={{ fontWeight: 'lighter' }}>{span}</span>}
      </h2>
      {children}
    </div>
  );
}

function TrackOrdering() {
  return (
    <div className={Style.placeContainer}>
      <div className={Style.placeContent}>
        <div className={Style.placeVideo}>
          <h2>
            Tracking your order on Jumia is easy and simple. Here's how to do
            it:
          </h2>
          <div className={Style.videoContainer}>
            <video
              controls
              // autoPlay=""
              // loop
              // muted
              poster="../../../public/images/track2.jpeg"
              className={Style.video}
            >
              <source
                src="../../../public/images/trackOrder.mp4"
                className={Style.video}
              ></source>
            </video>
          </div>
        </div>
        <div className={Style.orderSteps}>
          <EachOrderStep
            header="Step 1:Log in to your Jumia account"
            image="../../../public/images/t1.png"
            width1="60%"
          >
            <ul>
              <li>
                Access the{' '}
                <span style={{ color: 'orange' }}>JUMIA WEBSITE</span> and log
                in to your account.
              </li>
            </ul>
          </EachOrderStep>
          <EachOrderStep
            header="Step 2: Click on the 'Orders' tab in your account dashboard
In your My Account area, access the Order tab."
            image="../../../public/images/t1a.png"
            width1="60%"
          >
            <ul>
              <li>
                Review the product content and Click on the “Add to Cart” button
              </li>
              <li>
                Select the desired quantity of the product in your cart and
                proceed to checkout
              </li>
            </ul>
          </EachOrderStep>
          <EachOrderStep
            header="Step 3: Find the order you want to track and click on 'See Details'"
            image="../../../public/images/t3.png"
            width1="60%"
          ></EachOrderStep>
          <EachOrderStep
            header="Step 4: On the order details page, you can view the current status and a complete tracking history, including a link to track the status live."
            image="../../../public/images/t4a.png"
            width1="60%"
            width2="100%"
            image2="../../../public/images/t6.png"
          ></EachOrderStep>

          <div className={Style.lastMessage}>
            <p>
              Alternatively, you can also track your order by using your package
              number provided in your shipping confirmation email. Simply enter
              the package number into Jumia's{' '}
              <span style={{ color: 'orange' }}>PACKAGE TRACKING PAGE</span> to
              view the latest updates on your package.
            </p>
            <p>
              Stay updated on the status of your Jumia order and enjoy a
              seamless shopping experience by following these simple steps.
            </p>
            <p>
              <b style={{ display: 'block' }}>Note :</b> Timelines quoted are
              business days -<b>Monday to Friday </b>
              only, excluding weekends and holidays. They vary depending on the
              delivery option chosen. The below delivery timelines are for
              orders placed <b>before 6pm</b> . Order placed <b>after 6pm</b> is
              +1 day added to the delivery timelines.
            </p>

            <table>
              <tr>
                <td className={Style.bold}>Zone1</td>
                <td>Accra</td>
                <td>Tema</td>
                <td colSpan={10}></td>
              </tr>
              <tr>
                <td className={Style.bold}>Zone_2</td>
                <td>Amasaman</td>
                <td>Dawhenya</td>
                <td>Dodowa</td>
                <td>Gbawe </td>
                <td>Kasoa </td>
                <td>Kitase </td>
                <td>Oyarita </td> <td>Prampram </td> <td>Weija </td>
                <td>Kumasi</td>
              </tr>
              <tr>
                <td className={Style.bold}>Zone_3 </td>
                <td>Ahafo </td>
                <td>Ashanti </td>
                <td>Bono </td>
                <td>Brong-Ahafo </td>
                <td>Central </td>
                <td>Eastern </td>
                <td>Volta </td> <td>Western </td> <td> Western </td>
                <td>North</td>
              </tr>
              <tr>
                <td className={Style.bold}>Zone_4 </td>
                <td>Bono </td>
                <td> East</td>
                <td> North </td>
                <td>East </td>
                <td>Northern </td>
                <td>Oti </td>
                <td>Savannah</td> <td> Upper East </td>
                <td colSpan={2}>Upper West</td>
              </tr>
            </table>

            <p>We hope this guide has been helpful. Happy shopping!</p>
          </div>
        </div>
      </div>
    </div>
  );
}
function PlaceOrdering() {
  return (
    <div className={Style.placeContainer}>
      <div className={Style.placeContent}>
        <div className={Style.placeVideo}>
          <h2>How to place an order </h2>
          <div className={Style.videoContainer}>
            <video
              controls
              // autoPlay=""
              // loop
              // muted
              poster="../../../public/images/jumia.png"
              className={Style.video}
            >
              <source
                src="../../../public/images/jumia.mp4"
                className={Style.video}
              ></source>
            </video>
          </div>
        </div>
        <div className={Style.orderSteps}>
          <EachOrderStep
            header="Step 1: Browse and choose your product"
            image="../../../public/images/step1.png"
          >
            <ul>
              <li>Access the JUMIA WEBSITE and log in to your account.</li>
              <li>
                Review your order information and click on the “Confirm Delivery
                Details” button
              </li>
            </ul>
          </EachOrderStep>
          <EachOrderStep
            header="Step 2: Add your product to your cart."
            image="../../../public/images/step2a.png"
            image2="../../../public/images/step2c.png"
            width1="40%"
            width2="100%"
          >
            <ul>
              <li>
                Review the product content and Click on the “Add to Cart” button
              </li>
              <li>
                Select the desired quantity of the product in your cart and
                proceed to checkout
              </li>
            </ul>
          </EachOrderStep>
          <EachOrderStep
            header="Step 3: Complete the checkout"
            image="../../../public/images/step3.png"
            width1="40%"
          >
            <ul>
              <li>
                Fill in your delivery address and choose your preferred delivery
                method.
              </li>
              <li>
                Review your order information and click on the “Confirm Delivery
                Details” button
              </li>
            </ul>
          </EachOrderStep>
          <EachOrderStep
            header="Step 4: Select your payment method and pay for your order"
            image="../../../public/images/step4.png"
            width1="35%"
          >
            <ul>
              <li>Select your preferred payment method</li>
              <li>
                Click on " Confirm Payment Method" and complete the payment
                process.
              </li>
            </ul>
          </EachOrderStep>
          <EachOrderStep
            header="Step 5: Review your order summary"
            image="../../../public/images/step5.png"
            width1="35%"
          >
            <ul>
              <li>
                Check all order details, quantity, amount and click on " Confirm
                Order".
              </li>
            </ul>
          </EachOrderStep>
          <EachOrderStep image="../../../public/images/step6.png" width1="80%">
            <ul>
              <li>
                Once your order is placed, a unique order number is generated,
                which can be used to track your order.
              </li>
              <li>
                You can also track your order by logging into your JUMIA ACCOUNT
                and clicking on the “My Orders” tab.
              </li>
            </ul>
          </EachOrderStep>
          <div className={Style.lastMessage}>
            <p>
              Note: To ensure a smooth order process, please make sure to
              provide accurate and complete delivery information, and choose a
              payment method that is available in your location.
            </p>
            <p>We hope this guide has been helpful. Happy shopping!</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function EachOrderStep({
  header,
  image,
  image2,
  children,
  width2,
  width1 = '50%',
}) {
  return (
    <div className={Style.eachStep}>
      <h2>{header}</h2>
      {children}
      <div className={Style.orderImage} style={{ width: width1 }}>
        <img src={image} />
      </div>
      {image2 && (
        <div className={Style.orderImage} style={{ width: width2 }}>
          <img src={image2} />
        </div>
      )}
    </div>
  );
}

function ShowCurrentCommand() {
  const { open, dispatch, checkModal } = useContext(Helper);
  return (
    <div className={Style.showContent}>
      <CurrentShow
        headMessage="What payment method are accepted on Jumia ?"
        keyNumber={1}
      >
        <h3>We accept a variety of payment methods, including:</h3>
        <ul className={Style.list}>
          <li>
            <span> Pay on Delivery</span> allows for payment in cash or with
            credit/debit cards, or Mobile Money via JumiaPay Post upon delivery.
          </li>
          <li>
            <span>JumiaPay </span> accepts payment through Mastercard, Visa, or
            Mobile Money.
          </li>
          <li>
            <span>Vouchers</span> allow you to pay using a voucher code. Bank
            Deposit/Transfer
          </li>
          <li>
            <span>Bank Deposit/Transfer</span>
          </li>
        </ul>
      </CurrentShow>
      <CurrentShow
        headMessage="How secure is your payment on Jumia"
        keyNumber={2}
      >
        <h3>
          JumiaPay is committed to use the best commercially available
          technology and procedures to protect the security of your online
          transactions. To secure your transaction, you have 2 levels of
          control:
        </h3>
        <ul className={Style.list}>
          <li> Your Jumia password</li>
          <li>
            Your one-time verification code sent by your bank to your phone.
          </li>
        </ul>
      </CurrentShow>
      <CurrentShow
        headMessage="What do I do if payment is declined ?"
        keyNumber={3}
      >
        <h3>This could have happened because:</h3>
        <ul className={Style.list}>
          <li>
            You attempted to pay via Debit/Credit Card but wrongly entered the
            Security PIN / Name / Expiry date or your card is not activated for
            online transactions by your bank. We suggest you select another
            payment method next time or call your bank to enable your card for
            future transactions.
          </li>
          <li>
            You did not update OTP sent as an SMS by the Bank. Sometimes the
            phone number registered with your card or bank account is different
            than the one you are using at the time of your transaction. Please
            call your bank to update to the correct phone number or use the SIM
            card associated with your bank account to get the OTP.
          </li>
          <li>
            You have insufficient funds/credit. In this case, select another
            payment method or make a transaction after you have sufficient
            funds/credit on your card/bank account.
          </li>
          <li>The bank has declined to process this transaction.</li>
        </ul>
      </CurrentShow>
      <CurrentShow
        headMessage="Can I pay on delivery for my order"
        keyNumber={4}
      >
        <h3>
          Yes, you can pay for your orders in cash upon delivery. You can now
          also use JumiaPay on delivery for all your pay-on-delivery orders.
        </h3>
        <h3>
          Yes, you heard right! You can now pay with your card, Mobile Money or
          USSD upon delivery via the JumiaPay post.
        </h3>
      </CurrentShow>
      <CurrentShow
        headMessage="What should I do if I have been charge twice for the same products "
        keyNumber={5}
      >
        <h3>
          If you have been charged twice for the same order, kindly check your
          bank statement to validate if a reversal has been done. If you are yet
          to see the value in your account, kindly reach out to us via our Live
          Chat channel.
        </h3>
        <h3>
          Please provide the following information to Jumia customer service
          when reporting a double charge:
        </h3>
        <ul className={Style.list}>
          <li>Your name and email address used to place the order.</li>
          <li>Order number and date of purchase.</li>
          <li>
            Details of the double charge (amount, date, and transaction number).
          </li>
        </ul>
        <h3>
          Our customer service will assist you in resolving the issue and
          arranging for a refund if applicable.
        </h3>
      </CurrentShow>
      <CurrentShow
        headMessage="How long does it take to proceed payment "
        keyNumber={6}
      >
        <h3>
          Most payments on Jumia are processed immediately when completed.
          However, specific processing times may vary depending on the payment
          method.
        </h3>
        <h3>
          To ensure that your payment is processed quickly, we recommend that
          you double-check all the information before completing the checkout.
          If you are experiencing an issue with your payment, please contact our
          customer service team for further assistance.
        </h3>
      </CurrentShow>
      <CurrentShow
        headMessage="What is Jumia store ? And how can I used it "
        keyNumber={6}
      >
        <h3>
          Your Jumia Store Credit can be acquired through refunds due to
          cancellations or returns or through various rewards and Top-ups. You
          can use this store credit to pay for your orders on Jumia and JumiaPay
          platforms, given that certain conditions are met. To view your
          existing store credits, go to your Jumia account and click on the
          'Account' tab, or log in to JumiaPay to check your balance.
        </h3>
      </CurrentShow>
      <CurrentShow headMessage="What is Jumia post? " keyNumber={7}>
        <h3>1.How do I pay via bank transfer on delivery via JumiaPay post?</h3>
        <h3>2.How do I pay with my card on delivery via JumiaPay post?</h3>
        <h3>3.How do I pay via USSD on delivery via JumiaPay post?</h3>
        <span>
          How do I pay via bank transfer on delivery via JumiaPay post?
        </span>
        <h3>
          If you prefer to pay using a bank transfer, follow the steps below:
        </h3>
        <ul className={Style.list}>
          <li>
            Upon delivery, kindly request from our delivery associate that you
            would like to pay with a bank transfer via ''JumiaPay."
          </li>
          <li>
            The Delivery associate will generate a link that will be sent to you
            via SMS on your registered phone number.
          </li>
          <li>
            Click on the link, and it will redirect you to the JumiaPay app page
            with the bank account details.
          </li>
          <li>
            Kindly ensure you transfer the to the JumiaPay account provided.
            <span>EXACT AMOUNT</span>
          </li>
          <li>Confirm that your payment was successful.</li>
        </ul>
        <h3>
          A unique or different bank account is provided for each transaction;
          do not keep the account information for future usage.
        </h3>
        <span>
          Please note: Do not make a direct transfer to the delivery associate's
          account.
        </span>
        <span>How do I pay with my card on delivery via JumiaPay post?</span>
        <h3>If you prefer to pay via USSD, kindly follow the steps below:</h3>
        <ul className={Style.list}>
          <li>
            Upon delivery, kindly request from our delivery associate that you
            would like to pay via ''JumiaPay."
          </li>
          <li>
            The Delivery associate will generate a link that will be sent to you
            via SMS on your registered phone number.
          </li>
          <li>
            Click on the link, and it will redirect you to the JumiaPay app page
            with the bank account details.
          </li>
          <li>
            Kindly ensure you pay the <span>EXACT AMOUNT</span> to the JumiaPay
            account provided using your bank's USSD code.
          </li>
          <li>Confirm that your payment was successful.</li>
        </ul>
      </CurrentShow>
      <CurrentShow
        headMessage="Can I cancel my order and get refund after payment  has been made "
        keyNumber={8}
      >
        <h3>
          If the order hasn't been shipped yet, you can cancel and get a refund.
        </h3>
      </CurrentShow>
      <CurrentShow
        headMessage="How do I know if payment has been processed succefully "
        keyNumber={9}
      >
        <h3>
          You can check the status of your payment by following these steps:
        </h3>
        <h3>
          <span>Step 1: </span>
          Go to the "Orders" section in your account dashboard.
        </h3>
        <h3>
          <span>Step 2: </span>
          Find the order in question and check its status. If the payment has
          been processed successfully, the order status should be "Confirmed."
        </h3>
        <h3>
          You will also receive a confirmation email from Jumia after a
          successful payment. If you do not receive a confirmation email or if
          you have any concerns about your payment, you can contact our customer
          service via Live Chat for assistance.
        </h3>
      </CurrentShow>
      <CurrentShow headMessage="What is JumiaPay on delivery " keyNumber={10}>
        <h3>
          JumiaPay on delivery is a cashless payment option that allows you to
          pay for your Jumia orders upon delivery. You can pay with your
          credit/debit card, Mastercard, and Mobile Money at the time of
          delivery, instead of cash.
        </h3>
        <h3>
          To pay with JumiaPay on delivery, simply ask our delivery associate to
          use JumiaPay as a payment method. Then, you can select your preferred
          payment method within JumiaPay.
        </h3>
      </CurrentShow>
      <CurrentShow
        headMessage="How does JumiaPay on delivery on delivery works "
        keyNumber={11}
      >
        <h3>You simply have to follow the steps below:</h3>
        <h3>
          1. Ask our delivery/PUS agent to use JumiaPay to pay for your package.
          The agent will share a QR code with you.
        </h3>
        <h3>
          2. Scan it to be redirected to the JumiaPay checkout platform.
          Alternatively, the agent may send you the link to the checkout page
          via SMS.
        </h3>
        <h3>
          3.Once on the JumiaPay platform, you may either login with your Jumia
          account or opt to pay as a guest. If you choose to login, you will be
          prompted to receive an OTP via SMS/email before proceeding to the
          checkout.
        </h3>
        <p>
          Please follow the payment steps as indicated. Once the payment is
          completed, the delivery/Pickup station agent will receive a
          confirmation message and will hand you your package
        </p>
      </CurrentShow>
    </div>
  );
}

function CurrentShow({ headMessage, children, keyNumber }) {
  const [open, setOpen] = useState(false);
  const [currentModal, setCurrentModal] = useState('');
  const { query, checkModal, dispatch } = useContext(Helper);

  useEffect(() => {
    setOpen((prev) => currentModal === checkModal && !prev);
  }, [currentModal, checkModal]);

  function handleModal() {
    //update modals(watch and parent);
    setCurrentModal(keyNumber);
    dispatch({ type: 'checkModal', payload: keyNumber });
    if (open) {
      setCurrentModal('');
    }
  }

  return (
    <div className={Style.eachData}>
      <Link>{!query ? 'Payments' : query}</Link>
      <div className={Style.messaging}>
        <div className={Style.textData}>
          <h2>{headMessage}</h2>
          <FontAwesomeIcon
            icon={open ? faMinus : faPlus}
            onClick={handleModal}
          />
        </div>
        {open ? <div className={Style.more}>{children}</div> : ''}
      </div>
    </div>
  );
}
function Command({ icon, text }) {
  const { query, dispatch } = useContext(Helper);

  function handleSetQuery(e) {
    console.log(e);
    const capital = text.split('')[0].toUpperCase();
    const texting = text.slice(1);
    const value = `${capital}${texting}`;

    dispatch({
      type: 'query',
      payload: value,
    });
  }

  return (
    <div
      className={Style.command}
      onClick={(e) => handleSetQuery(e)}
      style={
        query.toLowerCase() === text.toLowerCase()
          ? { borderLeft: '5px solid orange', overflow: 'hidden' }
          : {}
      }
    >
      <p>
        <FontAwesomeIcon icon={icon} />
        <span>{text}</span>
      </p>
      <FontAwesomeIcon icon={faArrowRight} color="#ff9a00" />
    </div>
  );
}
function HeaderHelps() {
  return (
    <div className={Style.help}>
      <div className={Style.head}>
        <p>Help Center</p>
        <h2>Hi, how can we help you?</h2>
      </div>
      <div className={Style.actions}>
        <PlaceOrder icon={faBagShopping} keyValue={1}>
          Place an order{' '}
        </PlaceOrder>
        <PlaceOrder icon={faCcPaypal} keyValue={2}>
          Pay for your order{' '}
        </PlaceOrder>
        <PlaceOrder icon={faSearchengin} keyValue={3}>
          Track your order{' '}
        </PlaceOrder>
        <PlaceOrder icon={faCancel} keyValue={4}>
          Cancel your order
        </PlaceOrder>
        <PlaceOrder icon={faRecycle} keyValue={5}>
          create a return
        </PlaceOrder>
      </div>
    </div>
  );
}

function PlaceOrder({ children, icon, keyValue }) {
  const [topColor, setTopColor] = useState('');
  const { dispatch, ask } = useContext(Helper);

  const { askNumber } = useSelector((state) => state.helper);
  console.log(askNumber);

  useEffect(() => {
    console.log('hello', askNumber);
    setTopColor(askNumber === keyValue ? askNumber : '');
    dispatch({ type: 'ask', payload: askNumber });
  }, [askNumber]);

  function handleCurrentModal() {
    dispatch({ type: 'ask', payload: keyValue });
    setTopColor(keyValue);
  }
  return (
    <div
      className={Style.helpOder}
      style={
        topColor === ask
          ? { borderTop: '5px solid orange', overflow: 'hidden' }
          : {}
      }
      onClick={handleCurrentModal}
    >
      <span>{children}</span>
      <p>
        <FontAwesomeIcon icon={icon} />
      </p>
    </div>
  );
}

export default Help;
