
import React, { useState } from "react"; 
import styled from "styled-components";
import { Formik, Form, Field } from "formik";

const Backdrop = styled.div`
  position:fixed; inset:0; background:rgba(0,0,0,.45);
  display:grid; place-items:center; z-index:50;
`;
const Card = styled.div`
  width:560px; max-width:calc(100% - 40px);
  background:#fff; border-radius:16px; padding:28px 32px 26px;
  box-shadow:${({theme})=>theme.colors.shadow};
`;
const Title = styled.h3`margin:4px 0 16px; text-align:center; font-size:24px;`;
const Label = styled.label`display:block; font-size:12px; color:#6e6e6e; margin:12px 0 6px;`;
const Input = styled(Field)`
  width:100%; height:42px; border-radius:10px; border:0;
  background:#efefef; padding:0 14px; outline:none; font-size:14px;
`;
const Row = styled.div`display:flex; justify-content:center; margin-top:16px;`;
const Button = styled.button`
  background:${({theme})=>theme.colors.orange}; color:#fff; border:0;
  border-radius:10px; padding:10px 22px; cursor:pointer; font-weight:600;
`;
const Hint = styled.div`
  margin-top:10px; font-size:12px; color:#7a7a7a; text-align:center;
  span {
    color: ${({theme})=>theme.colors.orange};
    cursor: pointer;
    font-weight: 600;
  }
`;
export default function AuthModal({ onClose, onSubmit }){
  const [isLoginView, setIsLoginView] = useState(false);
  return (
    <Backdrop onClick={(e)=>{ if(e.target===e.currentTarget) onClose(); }}>
      <Card>
        <Title>{isLoginView ? 'Log in' : 'Sign up'}</Title>
        <Formik       
          initialValues={{ username: "", email: "", password: "" }}     
          validate={(v)=>{
            const e={};
            if (!isLoginView && !v.username) e.username="Required"; 
            if (!v.email) e.email="Required";
            if (!v.password) e.password="Required";
            return e;
          }}
          onSubmit={(vals)=> {
            const dataToSubmit = isLoginView ? { email: vals.email, password: vals.password, username: vals.email.split('@')[0] } : vals;
            onSubmit(dataToSubmit);
          }}>
          {()=>(
            <Form noValidate>
              {!isLoginView && (
                <div><Label>Username</Label><Input name="username" placeholder="Username" /></div>
              )}
              <div><Label>E-Mail</Label><Input name="email" type="email" placeholder="E-Mail" /></div>
              <div><Label>Password</Label><Input name="password" type="password" placeholder="Password" /></div>
              <Row>
                <Button type="submit">{isLoginView ? 'Log in' : 'Sign up'}</Button>
              </Row>
              <Hint>
                {isLoginView
                  ? <>Don't have an account? <span onClick={() => setIsLoginView(false)}>Sign up</span></>
                  : <>Already have an account? <span onClick={() => setIsLoginView(true)}>Log in</span></>
                }
              </Hint>
            </Form>
          )}
        </Formik>
      </Card>
    </Backdrop>
  );
}
