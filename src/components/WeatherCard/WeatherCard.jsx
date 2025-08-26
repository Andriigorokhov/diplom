import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { fetchWeatherByCity } from "../../api/weather"; 
import { FiHeart, FiRefreshCw, FiTrash2 } from "react-icons/fi";

const Card = styled.article`
  background:#fff; border-radius:12px; box-shadow:0 12px 30px rgba(0,0,0,.18);
  width:320px; padding:16px 14px;
`;
const City = styled.div`font-size:12px; color:#7d7d7d; margin-bottom:6px;`;
const Time = styled.div`text-align:center; font-weight:600; margin-bottom:4px;`;
const Icon = styled.div`display:grid; place-items:center; margin:10px 0; img{width:64px;}`;
const Temp = styled.div`text-align:center; font-weight:600; margin:6px 0 2px;`;
const Row = styled.div`display:flex; justify-content:space-between; align-items:center; margin-top:8px;`;
const Mini = styled.div`display:flex; gap:10px; color:#ff6b6b; svg{cursor:pointer;}`;
const Btn = styled.button`
  border:0; background:#f2f2f2; border-radius:999px; padding:6px 10px; cursor:pointer; font-size:12px;
`;

export default function WeatherCard({ city, onRemove, onSelect }){
  const [data, setData] = useState(null);

  const load = async () => { 
    const w = await fetchWeatherByCity(city); 
    setData(w); 
  };

  useEffect(() => { 
    load(); 
  }, [city]);

  const topDate = (dt) => new Date(dt * 1000).toLocaleString("en-GB", { hour: "2-digit", minute: "2-digit" });

  return (
    <Card>
      <City>{data?.name || city}, {data?.sys?.country || ""}</City>
      <Time>{data ? topDate(data.dt) : "—:—"}</Time>
      <Icon>
        <img alt="" src={`https://openweathermap.org/img/wn/${data?.weather?.[0]?.icon || "01d"}@2x.png`} />
      </Icon>
      <Temp>{Math.round(data?.main?.temp ?? 22)}°C</Temp>
      <div style={{ textAlign: "center", fontSize: 12, color: "#7d7d7d" }}>{data?.weather?.[0]?.main || "Clear"}</div>
      <Row>
        <Mini>
          <FiHeart/>
          <FiRefreshCw title="Update now" onClick={load}/>
          <FiTrash2 title="Remove" onClick={() => onRemove?.(city)} />
        </Mini>
        <Btn onClick={() => onSelect?.(city)}>See more</Btn>
      </Row>
    </Card>
  );
}