import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { fetchCurrentWeather } from "../../api/weather";

const Section = styled.section`
  max-width:1200px; margin:18px auto; padding:0 24px;
`;
const Grid = styled.div`
  display:grid; gap:14px; grid-template-columns:repeat(4, 1fr);
  @media (max-width:1199px){ grid-template-columns:repeat(2, 1fr); }
  @media (max-width:767px){ grid-template-columns:1fr; }
`;
const Tile = styled.div`
  background:#fff; border-radius:12px; padding:16px; box-shadow:0 12px 30px rgba(0,0,0,.12);
  display:grid; place-items:center; text-align:center;
`;
const Key = styled.div`font-size:12px; color:#7b7b7b;`;
const Val = styled.div`font-size:20px; font-weight:700; margin-top:6px;`;
export default function WeatherDetails({ city }){
  const [d,setD]=useState(null);
  useEffect(()=>{ (async()=> setD(await fetchCurrentWeather(city)))(); },[city]);
  if(!city) return null;

  return (
    <Section>
      <Grid>
        <Tile><Key>Morning</Key><Val>{Math.round((d?.main?.temp_min ?? 20))}°C</Val></Tile>
        <Tile><Key>Day</Key><Val>{Math.round((d?.main?.temp ?? 22))}°C</Val></Tile>
        <Tile><Key>Evening</Key><Val>{Math.round((d?.main?.temp_max ?? 26))}°C</Val></Tile>
        <Tile><Key>Humidity</Key><Val>{d?.main?.humidity ?? 50}%</Val></Tile>
        <Tile><Key>Pressure</Key><Val>{d?.main?.pressure ?? 1017} Pa</Val></Tile>
        <Tile><Key>Wind speed</Key><Val>{d?.wind?.speed ?? 3.7} m/s</Val></Tile>
        <Tile><Key>Visibility</Key><Val>Unlimited</Val></Tile>
        <Tile><Key>Condition</Key><Val>{d?.weather?.[0]?.main ?? "Clear"}</Val></Tile>
      </Grid>
    </Section>
  );
}
