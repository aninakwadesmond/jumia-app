import LoginForm from '../Components/LoginForm/LoginForm';
import { json, redirect } from 'react-router-dom';

function ConfirmOtp() {
  return <LoginForm welcome={true} button="Login" codeOtp={true} />;
}

export default ConfirmOtp;

export async function action({ request, params }) {
  console.log('triggered');
  const formData = await request.formData();
  const events = Object.fromEntries(formData.entries());
  console.log(events);

  const response = await fetch('http://localhost:5000/account/verify', {
    method: request.method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(events),
  });

  if (!response.ok) {
    throw json({ message: 'Could not verify' }, { status: 500 });
  }
  console.log(response.status);
  const data = await response.json();
  return data;
}
