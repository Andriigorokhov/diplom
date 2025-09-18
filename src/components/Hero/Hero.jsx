import React, { useMemo, useState } from "react";
import styled from "styled-components";
import { FaSearch } from "react-icons/fa";

const Section = styled.section`
  position:relative; min-height:420px;
  background:url("/hero.jpg") center/cover no-repeat;
  color:#fff; display:flex; align-items:center;
`;
const Overlay = styled.div`
  position:absolute; inset:0;
  background:linear-gradient(180deg, rgba(0,0,0,.35), rgba(0,0,0,.55));
`;
const Inner = styled.div`
  position:relative; z-index:1; width:100%;
  max-width:1200px; margin:0 auto; padding:40px 24px 60px;
  display:flex; flex-direction:column; gap:26px;
`;
const Title = styled.h1`
  margin: 0;
  text-align: center;
  font-weight: 700;
  color: #fff;
  font-size: 36px;
  @media (max-width: 767px) {
    font-size: 28px;
  }
`;
const Row = styled.div`
  max-width: 760px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 26px;
  align-items: start;
  justify-items: center;
  p { margin: 0; line-height: 1.6; color: #fff; }
  .divider { width: 2px; height: 84px; background: #fff; opacity: .9; }
  @media (max-width: 767px) {
    grid-template-columns: 1fr;
    gap: 16px;
    .divider { display: none; }
    p { text-align: center; font-size: 14px; }
  }
`;
const Search = styled.form`
  max-width:760px; width:92%; margin:0 auto; display:flex; align-items:center;
  background:${({theme})=>theme.colors.inputBg}; border-radius:${({theme})=>theme.r.md}; overflow:hidden;
  input{flex:1; padding:14px 16px; border:0; background:transparent; outline:none; color:#333;}
  button{width:48px; height:44px; border:0; background:${({theme})=>theme.colors.orange}; display:grid; place-items:center; cursor:pointer;}
  @media (max-width: ${({ theme }) => theme.bp.tablet}) {
    width: 100%;
 }
`;


function useHeroText(){
  return useMemo(()=>{
    const d=new Date();
    const month=d.toLocaleString("en-US",{month:"long"});
    const weekday=d.toLocaleString("en-US",{weekday:"long"});
    const day=d.getDate();
    const suffix=(n)=> (n%10===1&&n%100!==11)?"st":(n%10===2&&n%100!==12)?"nd":(n%10===3&&n%100!==13)?"rd":"th";
    return {
      left:"Create your personal list of favorite cities and always be aware of the weather.",
      right:`${month} ${d.getFullYear()}\n${weekday}, ${day}${suffix(day)}`
    }
  },[]);
}

export default function Hero({ onSearch }){
  const text = useHeroText();
  const [q,setQ]=useState("");
  return (
    <Section>
      <Overlay/>
      <Inner>
        <Title>Weather dashboard</Title>
        <Row>
          <p>{text.left}</p>
          <div className="divider"/>
          <p style={{whiteSpace:"pre-line"}}>{text.right}</p>
        </Row>
        <Search onSubmit={(e)=>{e.preventDefault(); if(q.trim()) onSearch?.(q.trim());}}>
          <input placeholder="Search location..." value={q} onChange={(e)=>setQ(e.target.value)} />
          <button type="submit" aria-label="Search"><FaSearch color="#1f1f1f"/></button>
        </Search>
      </Inner>
    </Section>
  );
}