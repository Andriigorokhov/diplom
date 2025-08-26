import React from "react";
import styled from "styled-components";
import { FiInstagram, FiFacebook, FiGithub } from "react-icons/fi";

const Wrap = styled.footer`
  background:${({theme})=>theme.colors.footer}; color:#1f1f1f; margin-top:26px;
`;
const Inner = styled.div`
  max-width:1200px; margin:0 auto; padding:20px 24px; display:flex; align-items:center; justify-content:space-between; gap:20px;
  flex-wrap:wrap;
`;
const Logo = styled.div`display:flex; align-items:center; gap:8px; font-weight:700;`;
const Small = styled.div`font-size:12px;`;
export default function Footer(){
  return (
    <Wrap>
      <Inner>
        <Logo><span style={{fontWeight:800}}>24/7</span> forecast</Logo>
        <Small>Address<br/>Sichovykh str. 35<br/>Ukraine</Small>
        <Small>Contact us<br/><FiInstagram/> <FiFacebook/> <FiGithub/></Small>
      </Inner>
    </Wrap>
  );
}
