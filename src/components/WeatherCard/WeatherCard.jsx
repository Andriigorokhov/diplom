
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { fetchWeatherByCity } from "../../api/weather";
import { FiHeart, FiRefreshCw, FiTrash2 } from "react-icons/fi";
import clearSkyIcon from '../../images/clear sky.png';
import fewCloudsIcon from '../../images/few clouds.png';
import scatteredCloudsIcon from '../../images/scattered clouds.png';
import brokenCloudsIcon from '../../images/overcast clouds.png';
import lightRainIcon from '../../images/light rain.png';
import overcastCloudsIcon from '../../images/overcast clouds.png';


const getWeatherIcon = (description) => {
  const desc = description.toLowerCase();
  if (desc.includes("rain")) return lightRainIcon;
  if (desc.includes("clear")) return clearSkyIcon;
  if (desc.includes("few clouds")) return fewCloudsIcon;
  if (desc.includes("scattered clouds")) return scatteredCloudsIcon;
  if (desc.includes("clouds")) return overcastCloudsIcon;
  return fewCloudsIcon; 
};

const Card = styled.article`
  background:#fff; border-radius:12px; box-shadow:0 12px 30px rgba(0,0,0,.18);
  width:320px; padding:16px 14px;
`;
const City = styled.div`font-size:12px; color:#7d7d7d; margin-bottom:6px;`;
const Time = styled.div`text-align:center; font-weight:600; margin-bottom:4px;`;
const Icon = styled.div`display:grid; place-items:center; margin:10px 0; img{width:64px;}`;
const Temp = styled.div`text-align:center; font-weight:600; margin:6px 0 2px;`;
const Row = styled.div`display:flex; justify-content:space-between; align-items:center; margin-top:8px;`;
const Mini = styled.div`display:flex; gap:10px; svg{cursor:pointer; font-size: 18px;}`;
const Btn = styled.button`
  border:0; background:#f2f2f2; border-radius:999px; padding:6px 10px; cursor:pointer; font-size:12px;
`;
const ForecastButtons = styled.div`
  display: none;
  @media (max-width: 767px) {
    display: flex;
    gap: 8px;
    margin: 16px 0;
  }
`;

const ForecastButton = styled.button`
  flex: 1;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ff9900;
  background: ${({ isActive }) => (isActive ? '#ff9900' : '#fff')};
  color: ${({ isActive }) => (isActive ? '#fff' : '#333')};
  font-weight: 500;
  cursor: pointer;
`;
export default function WeatherCard({ city, onRemove, onSelect }){
  const [data, setData] = useState(null);
  
  const [isLiked, setIsLiked] = useState(() => {
    const likedCities = JSON.parse(localStorage.getItem("likedCities") || "[]");
    return likedCities.includes(city);
  });

  const handleLike = () => {
    const likedCities = JSON.parse(localStorage.getItem("likedCities") || "[]");
    let updatedLikes;
    if (isLiked) {
      updatedLikes = likedCities.filter(c => c !== city);
    } else {
      updatedLikes = [...likedCities, city];
    }
    localStorage.setItem("likedCities", JSON.stringify(updatedLikes));
    setIsLiked(!isLiked);
  };

  const load = async () => {
    const w = await fetchWeatherByCity(city);
    setData(w);
  };

  useEffect(() => { load(); }, [city]);

  const topDate = (dt) => new Date(dt * 1000).toLocaleString("en-GB", { hour: "2-digit", minute: "2-digit" });

  const weatherDescription = data?.weather?.[0]?.description || "clear sky";
  const iconSrc = getWeatherIcon(weatherDescription);

  return (
    <Card>
      <City>{data?.name || city}, {data?.sys?.country || ""}</City>
      <Time>{data ? topDate(data.dt) : "—:—"}</Time>
      <Icon>
        <img alt={weatherDescription} src={iconSrc} />
      </Icon>
      <ForecastButtons>
    <ForecastButton isActive>Hourly forecast</ForecastButton>
    <ForecastButton>Weekly forecast</ForecastButton>
  </ForecastButtons>
      <Temp>{Math.round(data?.main?.temp ?? 22)}°C</Temp>
      <div style={{ textAlign: "center", fontSize: 12, color: "#7d7d7d" }}>{data?.weather?.[0]?.main || "Clear"}</div>
      <Row>
        <Mini>
          <FiHeart
            onClick={handleLike}
            style={{ color: isLiked ? 'red' : '#ff6b6b', fill: isLiked ? 'red' : 'none' }}
            title="Like"
          />
          <FiRefreshCw title="Update now" onClick={load}/>
          <FiTrash2 title="Remove" onClick={() => onRemove?.(city)} />
        </Mini>
        <Btn onClick={() => onSelect?.(city)}>See more</Btn>
      </Row>
    </Card>
  );
}