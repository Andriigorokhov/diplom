
import React from "react";
import styled from "styled-components";
import instagramIcon from '../../images/instagram.png';
import facebookIcon from '../../images/facebook.png';
import whatsappIcon from '../../images/whatsapp.png';

const Wrap = styled.footer`
  background: #ff9900; 
  color: #fff; 
`;
const Inner = styled.div`
  max-width:1200px; margin:0 auto; padding:20px 24px; display:flex; align-items:center; justify-content:space-between; gap:20px;
  flex-wrap:wrap;
`;
const Logo = styled.div`display:flex; align-items:center; gap:8px; font-weight:700; font-size: 20px;`;
const Small = styled.div`font-size:14px; line-height: 1.5;`;


const SocialLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  img {
    width: 24px;
    height: 24px;
    cursor: pointer;
  }
`;

export default function Footer(){
  return (
    <Wrap>
      <Inner>
        <Logo><span style={{fontWeight:800}}>24/7</span> Connect</Logo>
        <Small>Address<br/>Sichovykh str. 35<br/>Ukraine</Small>
        <Small>Contact us<br/>
            <SocialLinks>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><img src={instagramIcon} alt="Instagram"/></a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><img src={facebookIcon} alt="Facebook"/></a>
                <a href="https://whatsapp.com" target="_blank" rel="noopener noreferrer"><img src={whatsappIcon} alt="WhatsApp"/></a>
            </SocialLinks>
        </Small>
      </Inner>
    </Wrap>
  );
}
