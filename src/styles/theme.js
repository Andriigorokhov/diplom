
import styled, { createGlobalStyle } from "styled-components";

export const theme = {
  colors: {
    bg: "#f8f5f5ad",
    text: "#1f1f1f",
    white: "#ffffff",
    line: "rgba(0,0,0,0.08)",
    orange: "#F4A059",
    inputBg: "rgba(255,255,255,0.85)",
    shadow: "0 12px 30px rgba(0,0,0,.18)"
  },
  bp: { mobile: "320px", tablet: "768px", desktop: "1200px" },
  r: { sm: "10px", md: "12px", xl: "16px", pill: "999px" }
};
export const GlobalStyles = createGlobalStyle`
  *,*::before,*::after{ box-sizing:border-box; }
  html, body, #root { height:100%; }
  body {
    margin:0;
    font-family:'Montserrat', system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
    background:${theme.colors.bg};
    color:${theme.colors.text};
  }
  img { display:block; max-width:100%; }
  a { color:inherit; text-decoration:none; }
`;

export const Page = styled.div`min-height:100%;`;