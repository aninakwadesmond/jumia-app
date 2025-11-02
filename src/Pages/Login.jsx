import { json, redirect } from 'react-router-dom';
import LoginForm from '../Components/LoginForm/LoginForm';

function Login() {
  return <LoginForm />;
}

export default Login;
export async function action({ request, params }) {
  const formData = await request.formData();
  const event = Object.fromEntries(formData.entries());
  const checked = Object.keys(event).includes('image');
  console.log(event, checked);

  const response = await fetch(
    `http://localhost:5000/account/${checked ? 'create' : 'registered'}`,
    {
      method: request.method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(event),
    }
  );
  // if (response.status === 403) {
  //   const responseData = await response.json();
  //   return redirect('/');
  // }

  if (!response.ok) {
    throw json({ message: 'Could not post data' }, { status: 500 });
  }
  const data = await response.json();
  // return data;
  return redirect('/login/welcome');
}
