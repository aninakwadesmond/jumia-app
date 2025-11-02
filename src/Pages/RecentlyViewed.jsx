// import { json } from 'express';
// import { defer } from 'lodash';
import { defer, json } from 'react-router-dom';
import RecentViewer from '../Components/Recent/RecentViewer';

function RecentlyViewed() {
  return (
    <div>
      <RecentViewer />
    </div>
  );
}
export default RecentlyViewed;

async function loaderData() {
  const response = await fetch(
    'https://dummyjson.com/products/category/smartphones'
  );

  if (!response.ok) {
    throw json({ message: 'Data not correctly fetch' }, { status: 402 });
  }

  const data = await response.json();
  console.log(data);
  return data;
}

export async function loader() {
  return defer({
    affordable: await loaderData(),
  });
}
