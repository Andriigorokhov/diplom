import React from "react";
import styled from "styled-components";

const Wrap = styled.header`
  position: sticky; top: 0; z-index: 20;
  background: #fff;
  border-bottom: 1px solid ${({theme})=>theme.colors.line};
`;
const Bar = styled.div`
  max-width: 1200px; height: 64px;
  margin: 0 auto; padding: 0 24px;
  display:flex; align-items:center; justify-content:space-between;
`;
const Left = styled.div`display:flex; align-items:center; gap: 20px;`;
const LogoRow = styled.div`display:flex; align-items:center; gap:10px; font-weight:700; color:#000;`;
const LogoImg = styled.img`width:28px; height:28px; object-fit:contain;`;
const Nav = styled.nav`
  display:none;
  @media (min-width:${({theme})=>theme.bp.tablet}){ display:block; }
  ul{display:flex; gap:24px; list-style:none; margin:0; padding:0;}
  a{font-weight:500; color:#333;}
`;
const Right = styled.div`display:flex; align-items:center; gap:12px;`;
const SignBtn = styled.button`
  background:${({theme})=>theme.colors.orange}; color:#fff; border:0;
  padding:8px 16px; border-radius:20px; cursor:pointer; font-weight:600;
  box-shadow:0 8px 20px rgba(244,160,89,.35);
`;
const Avatar = styled.div`
  width:34px; height:34px; border-radius:50%;
  background:#d9d9d9; color:#555; display:grid; place-items:center; font-weight:700;
`;
const UserName = styled.span`
  display:none; font-weight:600;
  @media (min-width:${({theme})=>theme.bp.tablet}){ display:inline; }
`;

export default function Header({ user, onOpenAuth, onLogout }) {
  return (
    <Wrap>
      <Bar>
        <Left>
          <LogoRow>
            <LogoImg src="/logo.png" alt="logo" />
            <span>forecast</span>
          </LogoRow>
          <Nav>
            <ul>
              <li><a href="#who">Who we are</a></li>
              <li><a href="#contacts">Contacts</a></li>
              <li><a href="#menu">Menu</a></li>
            </ul>
          </Nav>
        </Left>

        <Right>
          {user ? (
            <>
              <UserName>Hi, {user.username}</UserName>
              <Avatar title="Log out" onClick={onLogout}>
                {user.username?.[0]?.toUpperCase()}
              </Avatar>
            </>
          ) : (
            <>
              <SignBtn onClick={onOpenAuth}>Sign Up</SignBtn>
              <Avatar />
            </>
          )}
        </Right>
      </Bar>
    </Wrap>
  );
}
