import { faFacebook, faGoogle } from '@fortawesome/free-brands-svg-icons';
import { faEye, faEyeSlash, faStar } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  Form,
  Link,
  useActionData,
  useNavigate,
  useSubmit,
} from 'react-router-dom';
import { useGoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';

import Style from './Login.module.scss';
import { LoginSocialFacebook } from 'reactjs-social-login';
import { FacebookLoginButton } from 'react-social-login-buttons';
import { useContext, useEffect, useState } from 'react';
import { set } from 'mongoose';
import { handle } from 'express/lib/router';
import { number } from 'joi';
import { LogContext } from '../../Context/LogIn';
import { useDispatch, useSelector } from 'react-redux';
import {
  updateCode,
  updateEmail,
  updateEmailParent,
  updatePassword,
} from '../../StoreFeautres/LoginWel';

function LoginForm({ welcome = false, button = 'Continue', codeOtp }) {
  const [view, setView] = useState(false);
  const [count, setCount] = useState(50 * 60);
  // const [code, setCode] = useState([]);
  // const [email, setEmail] = useState('');
  // const [password, setPassword] = useState('');
  const submit = useSubmit();
  const data = useActionData();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  //navigate programaticcaly and getting json data stored temporarly
  useEffect(() => {
    if (!data) return;
    localStorage.setItem('user', JSON.stringify(data));
    navigate('/');
  }, [data, navigate]);

  const { otpEmail, email, code, password } = useSelector(
    (state) => state.login
  );

  useEffect(() => {
    if (!codeOtp) return;

    if (count <= 0) return;
    const id = setInterval(() => {
      setCount((prev) => prev - 1);
    }, 1000);

    return function () {
      clearInterval(id);
    };
  }, [count]);

  useEffect(() => {
    if (!data) return;
    console.log('yourData', data);
  }, [data]);

  const minutes = Math.floor(count / 60);
  const seconds = count % 60;

  function handleSubmit() {
    console.log(email);
    if (!email) return;

    // dispatch(updateEmail({ email }));
    if (!welcome && password) return;

    if (!codeOtp) {
      console.log('pass', { email, password });
      return submit({ email, password }, { method: 'post' });
    }

    console.log('hello', code);
    submit({ email, otp: code }, { method: 'post' });
  }

  return (
    <LogContext.Provider
      value={{
        minutes,
        seconds,
        count,
        code,
        // setCode,
        email,
        // setEmail,

        password,
        // setPassword,
        handleSubmit,
        otpEmail,
        codeOtp,
        welcome,
      }}
    >
      <div className={Style.container}>
        <div className={Style.contentForm}>
          <p className={Style.logo}>
            <FontAwesomeIcon icon={faStar} />
          </p>
          <div className={Style.contain}>
            <h2>Welcome to Jumia</h2>
            <p>
              Type your e-mail or phone number to log in or create a Jumia
              account.
            </p>
            <Form method="post" className={Style.form}>
              {!welcome ? (
                <InputEmail />
              ) : (
                <LoginWelcome view={view} setView={setView} />
              )}

              <button
                type={welcome ? 'button' : 'submit'}
                style={
                  count === 0
                    ? { backgroundColor: 'silver', cursor: 'not-allowed' }
                    : {}
                }
                onClick={handleSubmit}
              >
                {button}
              </button>
            </Form>
            {(!welcome || codeOtp) && <Login />}
          </div>
        </div>
      </div>
    </LogContext.Provider>
  );
}

function InputEmail() {
  const { email, setEmail } = useContext(LogContext);
  const dispatch = useDispatch();
  return (
    <input
      type="email"
      placeholder="Email or mobile number"
      name="email"
      value={email}
      onChange={(e) => dispatch(updateEmailParent(e.target.value))}
    />
  );
}
function Login() {
  const submit = useSubmit();
  const { welcome, codeOtp } = useContext(LogContext);
  return (
    <>
      {!codeOtp && (
        <>
          <p className={Style.terms}>
            <span>By continuing you agree to Jumia’s</span>
            <Link>Terms and condition</Link>
          </p>
          <div className={Style.otherways}>
            <LoginSocialFacebook
              appId="2224916064660586"
              onResolve={(data) => {
                const { email, name, picture, id: password } = data.data;
                const image = picture.data.url;
                console.log(data.data);
                return submit(
                  { email, name, password, image },
                  { method: 'post' }
                );
              }}
              onReject={(err) => {
                console.log(err);
              }}
              style={{ width: '100%' }}
            >
              {/* <FacebookLoginButton /> */}
              <LoginWith icon={faFacebook} bgColor="#4d72c9ff" color="#fff">
                Log in with Facebook
              </LoginWith>
            </LoginSocialFacebook>
            <LoginWith
              icon={faGoogle}
              bgColor="#fff"
              image="../../../public/images/search.png"
              onClick={true}
            >
              Login with Google
            </LoginWith>
          </div>
        </>
      )}
      {(!welcome || codeOtp) && (
        <>
          <p className={Style.futher}>
            For further support, you may visit the Help Center or contact our
            customer service team.
          </p>
          <h3 className={Style.jumia}>
            Jumia <FontAwesomeIcon icon={faStar} />
          </h3>
        </>
      )}
    </>
  );
}

function LoginWelcome({ view, setView }) {
  // const [code, setCode] = useState([]);
  const {
    code,
    setCode,
    setEmail,
    email,
    otpEmail,
    codeOtp,
    password,
    setPassword,
  } = useContext(LogContext);
  const { minutes, seconds, count } = useContext(LogContext);
  console.log(otpEmail, otpEmail.email);
  const dispatch = useDispatch();
  return (
    <>
      {!codeOtp && (
        <>
          <div className={Style.email}>
            <input
              type="email"
              placeholder="Email or mobile number"
              // name="email"
              value={email}
              // disabled={count <= 0 && true}
              onChange={(e) => dispatch(updateEmailParent(e.target.value))}
              defaultValue={otpEmail.email}
            />
            <span>Edit</span>
          </div>
          <div className={Style.password}>
            <input
              type={view ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={(e) => dispatch(updatePassword(e.target.value))}
              // name="password"
              // disabled={count <= 0 && true}
            />

            <FontAwesomeIcon
              icon={view ? faEye : faEyeSlash}
              onClick={() => setView((prev) => !prev)}
              style={{ color: view ? 'orange' : '' }}
            />
          </div>
        </>
      )}
      {codeOtp && (
        <>
          <div className={Style.codeBox}>
            {Array.from({ length: 4 }, (_, i) => i).map((el) => (
              <Input key={el} setCode={setCode} index={el} code={code} />
            ))}
          </div>
          <p>Enter your OTP code from your Mail</p>
          <p>{`${minutes < 9 ? `0${minutes}` : minutes} : ${
            seconds < 10 ? `0${seconds}` : seconds
          }`}</p>
        </>
      )}

      {count <= 0 && <button>Generate new OTP </button>}
    </>
  );
}

function Input({ setCode, index }) {
  const { code } = useSelector((state) => state.login);
  console.log(code);
  const dispatch = useDispatch();
  const [number, setNumber] = useState('');
  function handleCode(e) {
    const input = e.target.value;
    const lastCharacter = input.slice(-1);
    setNumber(lastCharacter);
    const newData = [...code];
    newData[index] = lastCharacter;
    console.log(newData);
    // console.log(newData.splice().join(''));
    // console.log(newData);
    // const data = newData
    //   .split('')
    //   .map((el) => Number(el))
    //   .filter((a) => a)
    //   .join('');
    // console.log('hello', data);
    const codeSet = newData
      .map((el) => Number(el))
      .filter((a) => a)
      .join('');
    console.log('yourdata', codeSet);
    dispatch(updateCode(codeSet));
    // ((prev) =>

    //   newData
    //     .map((el) => Number(el))
    //     .filter((a) => a)
    //     .join('')
    // );
  }

  return (
    <input
      type="text"
      value={number}
      onChange={(e) => handleCode(e)}
      // name={index}
    />
  );
}

function LoginWith({ icon, children, bgColor, color, image, onClick }) {
  const submit = useSubmit();
  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      console.log('Access Token:', tokenResponse.access_token);

      // Fetch user info using the access token
      const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
        headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
      });
      const userInfo = await res.json();
      const { email, name, sub: password, picture: image } = userInfo;
      console.log('helloClick');
      console.log('yourUser', userInfo, { email, name, password, image });
      submit({ email, name, password, image }, { method: 'post' });

      console.log('User Info:', userInfo);
    },
    onError: () => console.log('error data'),
  });

  return (
    <button
      style={{ backgroundColor: bgColor, color: color }}
      onClick={onClick && login}
      // onClick={login}
    >
      {!image ? (
        <FontAwesomeIcon icon={icon} />
      ) : (
        <span className={Style.icon}>
          <img src={image} alt="google" />
        </span>
      )}

      {children}
    </button>
  );
}

export default LoginForm;
