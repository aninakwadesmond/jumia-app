import Style from './About.module.scss';

function About() {
  return (
    <div className={Style.about}>
      <div className={Style.sections}>
        <div className={Style.section}>
          <h2>The Best Online Shopping Site in Ghana</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae minus
            numquam cum dolores repellendus provident amet, eligendi ex magni
            eveniet laborum vero eius aliquid possimus odit dolorum rem officia.
            Sunt. Voluptate totam at eaque optio sed sapiente quod incidunt et
            eos nihil reiciendis modi, blanditiis placeat dolore enim fugit vel
            similique quaerat ut eligendi itaque corrupti pariatur? Eos, est
            iure? Natus porro debitis quis possimus. Est, nemo incidunt
            explicabo corrupti dignissimos praesentium nisi enim fugit aperiam
            deleniti reprehenderit officiis laborum omnis earum blanditiis,
            consectetur, quasi temporibus sit! Culpa, in est! Accusamus ducimus
            quidem ut odio maiores officia expedita natus. Eos vel veritatis
            commodi architecto? Fugit unde consectetur voluptatibus, praesentium
            ipsa delectus? Eum doloremque architecto laboriosam voluptates autem
            eius perspiciatis deleniti. Iusto possimus nostrum odit magni.
            Tempora enim fugiat, sit quos, maxime veritatis magni deleniti
            aliquid vitae non provident, minus iusto repellat veniam dignissimos
            est possimus velit adipisci sequi impedit? Fuga.
          </p>
        </div>
        <div className={`${Style.section} ${Style.faq}`}>
          <h2>FAQ's</h2>
          <p>
            <span className={Style.question}>How Can I Place an Order?</span>
            <span>
              Placing an order is easy! Simply browse our website, select the
              products you want, add them to your cart, and proceed to checkout.
              Follow the on-screen instructions to complete your purchase.
            </span>
          </p>
          <p>
            <span className={Style.question}>
              What Payment Methods Do You Accept?
            </span>
            <span>
              We accept a variety of payment methods, including credit cards and
              cash on delivery. Choose the one that suits you best during the
              checkout process.
            </span>
          </p>
          <p>
            <span className={Style.question}>How Long Does Delivery Take?</span>
            <span>
              Delivery times vary depending on your location and the product. We
              strive to deliver your orders as quickly as possible, and you can
              check the estimated delivery time during the checkout process.
            </span>
          </p>
          <p>
            <span className={Style.question}>
              Do You Offer Refunds or Returns?
            </span>
            <span>
              Yes, we have a hassle-free return and refund policy. If you're not
              satisfied with your purchase, you can initiate a return request,
              and we'll guide you through the process.
            </span>
          </p>
          <p>
            <span className={Style.question}>
              Is My Personal Information Safe?
            </span>
            <span>
              Absolutely. We take data security seriously and have robust
              measures in place to protect your personal information. Your data
              is safe with us.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
