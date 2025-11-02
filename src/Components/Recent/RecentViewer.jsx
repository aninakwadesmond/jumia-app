import { Await, useRouteLoaderData } from 'react-router-dom';
import CardComponent from '../CardContainer/CardComponent';
import Footer from '../Footer/Footer';
import RootNavigation from '../RootNavigation/RootNavigation';
import Style from './recent.module.scss';
import { Suspense } from 'react';

function RecentViewer() {
  const { affordable } = useRouteLoaderData('product');
  console.log(affordable);
  return (
    <div className={Style.layout}>
      <div className={Style.content}>
        <div style={{ width: '100%' }}>
          <RootNavigation topper={false} />
        </div>
        <Suspense fallback={<p style={{ textAlign: 'center' }}>Loading...</p>}>
          <Await resolve={affordable}>
            {(affordable) => (
              <CardComponent
                heading="Recently viewed"
                bgColor="#fff"
                all="#000"
                row={2}
                add={true}
                colorbg="#fff"
                data={affordable}
              />
            )}
          </Await>
        </Suspense>
      </div>
      <div style={{ width: '100%' }}>
        <Footer />
      </div>
    </div>
  );
}

export default RecentViewer;
