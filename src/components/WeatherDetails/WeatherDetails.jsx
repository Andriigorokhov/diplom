

import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { fetchCurrentWeather } from "../../api/weather";
import feelsLikeIcon from '../../images/Feels like.png';
import humidityIcon from '../../images/Humidity.png';
import pressureIcon from '../../images/Pressure.png';
import visibilityIcon from '../../images/Visibility.png';
import windSpeedIcon from '../../images/Wind speed.png';

const Section = styled.section`
  max-width: 1200px;
  margin: 18px auto;
  padding: 0 24px;
`;

const Grid = styled.div`
  display: grid;
  gap: 14px;
  grid-template-columns: repeat(3, 1fr);

  @media (max-width: 767px) {
    grid-template-columns: 1fr;
  }
`;

const Tile = styled.div`
  background: #f0f3f8;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 8px 20px rgba(0,0,0,.08);
  display: grid;
  grid-template-areas:
    "key icon"
    "val icon";
  grid-template-columns: 1fr auto;
  align-items: center;
`;
const Key = styled.div`
  grid-area: key;
  font-size: 14px;
  color: #555;
`;
const Val = styled.div`
  grid-area: val;
  font-size: 22px;
  font-weight: 700;
  margin-top: 4px;
`;
const Icon = styled.img`
  grid-area: icon;
  width: 48px;
  height: 48px;
`;

const TempTile = styled(Tile)`
  grid-template-areas: "key" "temp-vals";
  grid-template-columns: 1fr;
  grid-template-rows: auto 1fr;
`;
const TempValues = styled.div`
  grid-area: temp-vals;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  font-size: 22px;
  font-weight: 700;
  margin-top: 4px;
`;

export default function WeatherDetails({ city }){
  const [d, setD] = useState(null);
  useEffect(() => { (async() => setD(await fetchCurrentWeather(city)))(); }, [city]);
  if (!d) return null;

  return (
    <Section>
      <Grid>
        <Tile>
          <Key>Feels like</Key>
          <Val>{Math.round(d.main.feels_like)}°C</Val>
          <Icon src={feelsLikeIcon} alt="Feels like"/>
        </Tile>
        <TempTile>
          <Key>Min / Max Temperature</Key>
          <TempValues>
            <div>Min: {Math.round(d.main.temp_min)}°C</div>
            <div>Max: {Math.round(d.main.temp_max)}°C</div>
          </TempValues>
        </TempTile>
        <Tile>
          <Key>Humidity</Key>
          <Val>{d.main.humidity}%</Val>
          <Icon src={humidityIcon} alt="Humidity"/>
        </Tile>
        <Tile>
          <Key>Pressure</Key>
          <Val>{d.main.pressure} Pa</Val>
          <Icon src={pressureIcon} alt="Pressure"/>
        </Tile>
        <Tile>
          <Key>Wind speed</Key>
          <Val>{d.wind.speed} m/s</Val>
          <Icon src={windSpeedIcon} alt="Wind speed"/>
        </Tile>
        <Tile>
          <Key>Visibility</Key>
          <Val>{d.visibility / 1000} km</Val>
          <Icon src={visibilityIcon} alt="Visibility"/>
        </Tile>
      </Grid>
    </Section>
  );
}