import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from 'yup';

const AuthContainer = styled.div`
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  display: grid;
  place-items: center;
  z-index: 100;
  padding: 20px;
  background-size: cover;
  background-position: center;
  transition: background-image 1s ease-in-out;
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.4);
    backdrop-filter: blur(5px);
    z-index: 1;
  }
`;

const Card = styled.div`
  position: relative;
  z-index: 2;
  width: 450px;
  max-width: 100%;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 16px;
  padding: 28px 32px 26px;
  box-shadow: 0 15px 40px rgba(0,0,0,.25);
  backdrop-filter: blur(10px);

  @media (max-width: 480px) {
    width: 100%;
    padding: 24px 20px;
  }
`;

const Title = styled.h3`
  margin: 4px 0 16px;
  text-align: center;
  font-size: 24px;
  color: #333;
`;

const Label = styled.label`
  display: block;
  font-size: 12px;
  color: #6e6e6e;
  margin: 12px 0 6px;
`;

const Input = styled(Field)`
  width: 100%;
  height: 42px;
  border-radius: 10px;
  border: 1px solid transparent;
  background: #efefef;
  padding: 0 14px;
  outline: none;
  font-size: 14px;
  &:focus {
    border-color: ${({theme})=>theme.colors.orange};
  }
`;

const ErrorText = styled.div`
  font-size: 12px;
  color: #d9534f;
  margin-top: 4px;
`;

const Row = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 16px;
`;

const Button = styled.button`
  background: ${({theme})=>theme.colors.orange};
  color: #fff;
  border: 0;
  border-radius: 10px;
  padding: 10px 22px;
  cursor: pointer;
  font-weight: 600;
  width: 100%;
  transition: background-color 0.2s;
  &:hover {
    background: #e08e00;
  }
`;

const Hint = styled.div`
  margin-top: 10px;
  font-size: 12px;
  color: #7a7a7a;
  text-align: center;
  span {
    color: ${({theme})=>theme.colors.orange};
    cursor: pointer;
    font-weight: 600;
  }
`;

const SignupSchema = Yup.object().shape({
  username: Yup.string().min(3, 'Too Short!').required('Required'),
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string()
    .min(8, 'Password must be 8 characters long')
    .matches(/[A-Z]/, 'Must contain one uppercase letter')
    .matches(/[a-z]/, 'Must contain one lowercase letter')
    .matches(/[0-9]/, 'Must contain one number')
    .matches(/[\W_]/, 'Must contain one special character')
    .required('Required'),
});

const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().required('Required'),
});

export default function AuthPage({ onAuthSuccess }){
  const [isLoginView, setIsLoginView] = useState(true);
  const [background, setBackground] = useState('');

  useEffect(() => {
  const fetchBackground = async () => {
    const PEXELS_API_KEY = 'hJ7UAQELgZrA9mEhBhhMWuDBlbpERYkluEd1C9aHukMtSloVZ6wIFFjq';
    const randomPage = Math.floor(Math.random() * 100) + 1;
    try {
      const response = await fetch(`https://api.pexels.com/v1/search?query=nature landscape&per_page=1&page=${randomPage}&orientation=landscape`, {
        headers: { Authorization: PEXELS_API_KEY }
      });
      const data = await response.json();
      if (data.photos && data.photos.length > 0) {
        setBackground(data.photos[0].src.large2x);
      }
    } catch (error) {
      console.error("Error fetching background:", error);
    }
  };
  fetchBackground();
}, []);
   return (
  <AuthContainer style={{ backgroundImage: `url(${background})` }}>
    <Card>
      <Title>{isLoginView ? 'Welcome Back!' : 'Create Account'}</Title>
      <Formik
        initialValues={{ username: "", email: "", password: "" }}
        validationSchema={isLoginView ? LoginSchema : SignupSchema}
        onSubmit={(values) => {
          const user = {
            username: isLoginView ? values.email.split('@')[0] : values.username,
            email: values.email
          };
          onAuthSuccess(user);
        }}
      >
        {() => (
          <Form noValidate>
            {!isLoginView && (
              <div>
                <Label>Username</Label>
                <Input name="username" placeholder="Enter your username" />
                <ErrorMessage name="username" component={ErrorText} />
              </div>
            )}
            <div>
              <Label>E-Mail</Label>
              <Input name="email" type="email" placeholder="Enter your email" />
              <ErrorMessage name="email" component={ErrorText} />
            </div>
            <div>
              <Label>Password</Label>
              <Input name="password" type="password" placeholder="Enter your password" />
              <ErrorMessage name="password" component={ErrorText} />
            </div>
            <Row>
              <Button type="submit">{isLoginView ? 'Log In' : 'Sign Up'}</Button>
            </Row>
            <Hint>
              {isLoginView
                ? <>Need an account? <span onClick={() => setIsLoginView(false)}>Sign up</span></>
                : <>Already have an account? <span onClick={() => setIsLoginView(true)}>Log in</span></>
              }
            </Hint>
          </Form>
        )}
      </Formik>
    </Card>
  </AuthContainer>
);
} // 👈 Ось тут виправлення - додано `}` та `;`.