
import React, { useEffect, useState } from "react";
import { ThemeProvider } from "styled-components";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { GlobalStyles, theme, Page } from "./styles/theme.js";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import WeatherCard from "./components/WeatherCard/WeatherCard";
import WeatherDetails from "./components/WeatherDetails/WeatherDetails";
import WeatherChart from "./components/WeatherChart/WeatherChart";
import WeeklyForecast from "./components/WeeklyForecast/WeeklyForecast";
import News from "./components/News/News";
import Gallery from "./components/Gallery/Gallery";
import Footer from "./components/Footer/Footer";
import AuthPage from "./components/AuthPage/AuthPage"; 

const HomePage = ({ cities, removeCity, setSelectedCity }) => (
  <section style={{maxWidth:1200, margin:"24px auto", padding:"0 24px", display:"flex", gap:16, flexWrap:"wrap", justifyContent:"center"}}>
    {cities.map((c,i)=>(
      <WeatherCard key={`${c}-${i}`} city={c} onRemove={removeCity} onSelect={setSelectedCity}/>
    ))}
  </section>
);

const MenuPage = ({ selectedCity, onRemove, onSelect }) => (
  <>
    {selectedCity ? (
      <>
        <div style={{display: 'flex', justifyContent: 'center', marginTop: '24px'}}>
          <WeatherCard city={selectedCity} onRemove={onRemove} onSelect={onSelect} />
        </div>
        <WeatherDetails city={selectedCity}/>
        <WeatherChart city={selectedCity}/>
        <WeeklyForecast city={selectedCity}/>
      </>
    ) : (
      <div style={{textAlign: 'center', margin: '50px', fontSize: '18px'}}>Please select a city to see the details.</div>
    )}
  </>
);

export default function App(){
  const [user,setUser]=useState(()=> JSON.parse(localStorage.getItem("wd_user")) || null);
  const [cities,setCities]=useState(()=>JSON.parse(localStorage.getItem("cities")||'["Prague","Kyiv","London"]'));
  const [selectedCity,setSelectedCity]=useState(()=>cities[0] || "");

  useEffect(()=>{ 
    if (user) {
      localStorage.setItem("wd_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("wd_user");
    }
  },[user]);

  useEffect(()=>{ localStorage.setItem("cities", JSON.stringify(cities)); },[cities]);
  const handleAuthSuccess = (data) => {
    setUser(data);
  };
  
  const handleLogout = () => {
    setUser(null);
  };
  
  const handleSearch=(q)=>{
    if(!q || cities.includes(q)) return;
    const newCities = [q, ...cities.slice(0, 2)];
    setCities(newCities);
    setSelectedCity(q);
  };
  
  const removeCity=(c)=> setCities(prev=>{
    const newArr = prev.filter(city => city !== c);
    if(selectedCity === c) setSelectedCity(newArr[0] || "");
    return newArr;
  });
  if (!user) {
    return (
      <ThemeProvider theme={theme}>
        <GlobalStyles/>
        <AuthPage onAuthSuccess={handleAuthSuccess} />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles/>
      <Router>
        <Page>
          <Header user={user} onLogout={handleLogout}/>
          <Hero onSearch={handleSearch}/>
          
          <Routes>
            <Route path="/" element={<HomePage cities={cities} removeCity={removeCity} setSelectedCity={setSelectedCity} />} />
            <Route path="/menu" element={<MenuPage selectedCity={selectedCity} onRemove={removeCity} onSelect={setSelectedCity} />} />
          </Routes>
          
          <News/>
          <Gallery/>
          <Footer/>
        </Page>
      </Router>
    </ThemeProvider>
  );
}