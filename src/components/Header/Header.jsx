import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { Link } from 'react-router-dom';
import userAvatar from '../../images/user.png';
import { FiMenu, FiX } from 'react-icons/fi';

const Wrap = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  background: #fff;
  border-bottom: 1px solid #ebebeb;
`;

const Bar = styled.div`
  max-width: 1200px;
  height: 64px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Left = styled.div`
  display: flex;
  align-items: center;
  gap: 32px;
`;

const LogoRow = styled(Link)`
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  color: #000;
  text-decoration: none;
`;

const LogoImg = styled.img`
  width: 28px;
  height: 28px;
  object-fit: contain;
`;

const Nav = styled.nav`
  display: none;
  @media (min-width: 768px) {
    display: block;
  }
  ul {
    display: flex;
    gap: 24px;
    list-style: none;
    margin: 0;
    padding: 0;
  }
  a {
    font-weight: 500;
    color: #333;
    text-decoration: none;
  }
`;

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const Avatar = styled.img`
  width: 34px;
  height: 34px;
  border-radius: 50%;
  object-fit: cover;
  background: #d9d9d9;
  cursor: pointer;
`;

const UserName = styled.span`
  display: none;
  font-weight: 600;
  @media (min-width: 768px) {
    display: inline;
  }
`;

const BurgerButton = styled.button`
  background: none;
  border: none;
  padding: 0;
  margin: 0;
  cursor: pointer;
  font-size: 24px;
  color: #333;
  display: none;
  @media (max-width: 767px) {
    display: block;
  }
`;

const MobileNav = styled.div`
  position: absolute;
  top: 64px;
  left: 0;
  right: 0;
  background: white;
  z-index: 99;
  box-shadow: 0 8px 16px rgba(0,0,0,0.1);
  padding: 24px;
  transform: ${({ isOpen }) => (isOpen ? 'translateY(0)' : 'translateY(-150%)')};
  transition: transform 0.3s ease-in-out;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
    text-align: center;
  }
  
  li {
    margin-bottom: 20px;
  }

  a {
    font-size: 18px;
    font-weight: 500;
    color: #333;
    text-decoration: none;
  }
`;

export default function Header({ user, onLogout }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <Wrap>
      <Bar>
        <Left>
          <LogoRow to="/">
            <LogoImg src="/logo.png" alt="logo" />
            <span>forecast</span>
          </LogoRow>
          <Nav>
            <ul>
              <li><Link to="/">Who we are</Link></li>
              <li><Link to="/">Contacts</Link></li>
              <li><Link to="/menu">Menu</Link></li>
            </ul>
          </Nav>
        </Left>
        <Right>
          {user && <UserName>Hi, {user.username}</UserName>}
          <Avatar 
            src={userAvatar} 
            title={user ? "Log out" : "Log In"} 
            onClick={user ? onLogout : null} 
          />
          <BurgerButton onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </BurgerButton>
        </Right>
      </Bar>

      <MobileNav isOpen={isMenuOpen}>
        <ul onClick={() => setIsMenuOpen(false)}>
          <li><Link to="/">Who we are</Link></li>
          <li><Link to="/">Contacts</Link></li>
          <li><Link to="/menu">Menu</Link></li>
        </ul>
      </MobileNav>
    </Wrap>
  );
}