import { json, redirect } from 'react-router-dom';
import LoginForm from '../Components/LoginForm/LoginForm';

function LoginWelcome() {
  return <LoginForm welcome={true} button="Login" />;
}

export default LoginWelcome;

export async function action({ request, params }) {
  console.log('incommimg data', request.body);
  const data = await request.formData();
  console.log(data);
  const events = Object.fromEntries(data.entries());
  console.log(1, events);

  const response = await fetch(`http://localhost:5000/account`, {
    method: request.method,
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(events),
  });

  if (!response.ok) {
    throw json({ message: 'error data' }, { status: 500 });
  }

  return redirect('/login/welcome/otp');
}
