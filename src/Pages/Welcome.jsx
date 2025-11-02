import {
  defer,
  json,
  useLoaderData,
  useLocation,
  useRouteLoaderData,
} from 'react-router-dom';
import About from '../Components/About/About';
import CardComponent from '../Components/CardContainer/CardComponent';
import FirstPage from '../Components/FirstPage/FirstPage';
import Footer from '../Components/Footer/Footer';
import { useEffect } from 'react';
import { Await } from 'react-router-dom';
import { Suspense } from 'react';

function Welcome() {
  const { pathname } = useLocation();
  const { affordable, sports, beauty } = useRouteLoaderData('products');

  useEffect(() => {
    window.scroll(0, 0);
  }, [pathname]);

  // const { affordable, beauty, sports } = useLoaderData();

  console.log(affordable, beauty);

  console.log(pathname);
  return (
    <div style={{ display: 'flex', gap: '2rem', flexDirection: 'column' }}>
      <FirstPage />

      <Suspense fallback={<p style={{ textAlign: 'center' }}>Loading...</p>}>
        <Await resolve={affordable}>
          {(loadedAffordable) => (
            <CardComponent
              heading="Flash Sales"
              font={true}
              timer={true}
              row={1}
              data={loadedAffordable}
            />
          )}
        </Await>
      </Suspense>

      <Suspense fallback={<p style={{ textAlign: 'center' }}>Loading</p>}>
        <Await resolve={affordable}>
          {(affordable) => (
            <CardComponent
              heading="Deals you dont want to miss | up to 50% off"
              bgColor="#476eae"
              row={4}
              data={affordable}
            />
          )}
        </Await>
      </Suspense>
      <Suspense fallback={<p style={{ textAlign: 'center' }}>Loading</p>}>
        <Await resolve={beauty}>
          {(beauty) => (
            <CardComponent
              heading="Deals you dont want to miss | up to 50% off"
              bgColor="#476eae"
              row={4}
              data={beauty}
            />
          )}
        </Await>
      </Suspense>

      <Suspense fallback={<p style={{ textAlign: 'center' }}>Loading</p>}>
        <Await resolve={sports}>
          {(sports) => (
            <CardComponent
              heading="Style up your Home  | Home makeover"
              bgColor="#476eae"
              row={1}
              data={sports}
            />
          )}
        </Await>
      </Suspense>

      {/* <CardComponent
        heading="Style up your Home  | Home makeover"
        bgColor="#476eae"
        row={1}
      />
      <CardComponent
        heading="Television  | Home makeover"
        bgColor="#476eae"
        row={1}
      />
      <CardComponent
        heading="Appliance  | Home makeover"
        bgColor="#476eae"
        row={1}
      />
      <CardComponent
        heading="Save big now  | Home makeover"
        bgColor="#476eae"
        row={1}
      />
      <CardComponent
        heading="clearance sales  | Home makeover"
        bgColor="#476eae"
        row={1}
      />
      <CardComponent
        heading="washers & dryes  | Home makeover"
        bgColor="#476eae"
        row={1}
      />
      <CardComponent
        heading="beauty   | up to 60% off"
        bgColor="#476eae"
        row={1}
      />
      <CardComponent
        heading="mens sneakers   | up to 45% off"
        bgColor="#476eae"
        row={1}
      />
      <CardComponent
        heading="falaa Deals   | up to 50% off"
        bgColor="#476eae"
        row={1}
      />
      <CardComponent
        heading="mens fashions   | up to 55% off"
        bgColor="#476eae"
        row={1}
      />
      <CardComponent
        heading="mobile accessories   | up to 30% off"
        bgColor="#476eae"
        row={1}
      />
      <CardComponent
        heading="fridges & freezers   | up to 55% off"
        bgColor="#476eae"
        row={1}
      />
      <CardComponent
        heading="hot phone deals  | up to 55% off"
        bgColor="#476eae"
        row={1}
      />
      <CardComponent
        heading="computing  | up to 55% off"
        bgColor="#476eae"
        row={1}
      />
      <CardComponent
        heading="womens fashion  | up to 55% off"
        bgColor="#476eae"
        row={1}
      />
      <CardComponent
        heading="groceries  | up to 55% off"
        bgColor="#476eae"
        row={1}
      />
      <CardComponent
        heading="cooling   | up to 55% off"
        bgColor="#476eae"
        row={1}
      /> */}
      <About />
      <Footer />
    </div>
  );
}

export default Welcome;

async function loaderGoods() {
  const response = await fetch('https://dummyjson.com/products');
  if (!response.ok) {
    throw json({ message: 'Faileed to load data' }, { status: 401 });
  } else {
    const responseData = await response.json();
    return responseData;
  }
}

async function loaderBeauty() {
  const response = await fetch(
    'https://dummyjson.com/products/category/smartphones'
  );
  if (!response.ok) {
    throw json({ message: 'No beauty  material' });
  } else {
    const responseData = response.json();
    return responseData;
  }
}
async function loaderSports() {
  const response = await fetch(
    'https://dummyjson.com/products/category/sports-accessories'
  );
  if (!response.ok) {
    throw json({ message: 'No beauty  material' });
  } else {
    const responseData = response.json();
    return responseData;
  }
}

export async function loader() {
  return defer({
    affordable: await loaderGoods(),
    beauty: loaderBeauty(),
    sports: loaderSports(),
  });
}
