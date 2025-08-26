import React, { useEffect, useState } from "react";
import { ThemeProvider } from "styled-components";
import { GlobalStyles, theme, Page } from "./styles/theme";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import AuthModal from "./components/AuthModal/AuthModal";
import WeatherCard from "./components/WeatherCard/WeatherCard";
import WeatherDetails from "./components/WeatherDetails/WeatherDetails";
import WeatherChart from "./components/WeatherChart/WeatherChart";
import WeeklyForecast from "./components/WeeklyForecast/WeeklyForecast";
import News from "./components/News/News";
import Gallery from "./components/Gallery/Gallery";
import Footer from "./components/Footer/Footer";

export default function App(){
  const [user,setUser]=useState(null);
  const [openAuth,setOpenAuth]=useState(false);
  const [cities,setCities]=useState(()=>JSON.parse(localStorage.getItem("cities")||'["Prague","Prague","Prague"]'));
  const [selectedCity,setSelectedCity]=useState("Prague");

  useEffect(()=>{ const u=localStorage.getItem("wd_user"); if(u) setUser(JSON.parse(u)); },[]);
  useEffect(()=>{ localStorage.setItem("cities", JSON.stringify(cities)); },[cities]);

  const handleLogin=(data)=>{ setUser(data); localStorage.setItem("wd_user", JSON.stringify(data)); setOpenAuth(false); };
  const handleLogout=()=>{ localStorage.removeItem("wd_user"); setUser(null); };
  const handleSearch=(q)=>{ if(!q) return; setCities(prev=>[q, ...prev.slice(0,2)]); setSelectedCity(q); };
  const removeCity=(c)=> setCities(prev=>{
    const idx = prev.indexOf(c);
    const newArr = prev.filter((x,i)=> !(x===c && i===idx));
    if(selectedCity===c) setSelectedCity(newArr[0] || "");
    return newArr;
  });

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles/>
      <Page>
        <Header user={user} onOpenAuth={()=>setOpenAuth(true)} onLogout={handleLogout}/>
        <Hero onSearch={handleSearch}/>
        <section style={{maxWidth:1200, margin:"24px auto", padding:"0 24px", display:"flex", gap:16, flexWrap:"wrap", justifyContent:"space-between"}}>
          {cities.map((c,i)=>(
            <WeatherCard key={`${c}-${i}`} city={c} onRemove={removeCity} onSelect={setSelectedCity}/>
          ))}
        </section>
        {selectedCity && (
          <>
            <WeatherDetails city={selectedCity}/>
            <WeatherChart city={selectedCity}/>
            <WeeklyForecast city={selectedCity}/>
          </>
        )}
        <News/>
        <Gallery/>
        <Footer/>
        {openAuth && <AuthModal onClose={()=>setOpenAuth(false)} onSubmit={handleLogin}/>}
      </Page>
    </ThemeProvider>
  );
}
