
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { fetchWeekly } from "../../api/weather";
import clearSkyIcon from '../../images/clear sky.png';
import fewCloudsIcon from '../../images/few clouds.png';
import lightRainIcon from '../../images/light rain.png';
import overcastCloudsIcon from '../../images/overcast clouds.png';
import scatteredCloudsIcon from '../../images/scattered clouds.png';

const getIconByMain = (main) => {
  const mainLower = main.toLowerCase();
  switch (mainLower) {
    case 'rain':
    case 'drizzle':
    case 'thunderstorm':
      return lightRainIcon;
    case 'clouds':
      return overcastCloudsIcon;
    case 'clear':
      return clearSkyIcon;
    case 'snow':
    case 'mist':
    case 'fog':
      return overcastCloudsIcon;
    default:
      return fewCloudsIcon;
  }
};

const Section = styled.section`
  max-width: 1200px;
  margin: 18px auto;
  padding: 0 24px;
`;

const Card = styled.div`
  background: #f0f3f8;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 8px 20px rgba(0,0,0,.08);
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;

  @media (max-width: 767px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }
`;

const Title = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0 0 10px 10px;
`;

const DayCard = styled.div`
  background: #fff;
  border-radius: 10px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;

  @media (min-width: 768px) {
    flex-direction: row;
    justify-content: space-between;
    padding: 10px 16px;
  }
`;

const DayInfo = styled.div`
  font-weight: 600;
  color: #333;
`;

const Icon = styled.img`
  width: 48px;
  height: 48px;
`;

const Temp = styled.div`
  font-weight: 600;
  color: #333;
  font-size: 16px;
`;

const Description = styled.div`
  color: #777;
  font-size: 14px;
`;

export default function WeeklyForecast({ city }) {
  const [days, setDays] = useState(null);

  useEffect(() => {
    if (!city) return;
    (async () => {
      const res = await fetchWeekly(city);
      setDays(res?.days || []);
    })();
  }, [city]);

  if (!days) return null;

  return (
    <Section>
      <Card>
        <Title>8-day forecast</Title>
        <Grid>
          {days.map((d, i) => {
            const date = new Date(d.dt * 1000);
            const formattedDate = date.toLocaleString("en-US", {
              weekday: "short",
              day: "numeric",
              month: "short"
            });
            const mainWeather = d.weather[0].main;
            const iconSrc = getIconByMain(mainWeather);
            const temp = `${Math.round(d.temp.max)}/${Math.round(d.temp.min)}°C`;
            
            return (
              <DayCard key={i}>
                <DayInfo>{formattedDate}</DayInfo>
                <Icon src={iconSrc} alt={mainWeather} />
                <Temp>{temp}</Temp>
                <Description>{d.weather[0].description}</Description>
              </DayCard>
            );
          })}
        </Grid>
      </Card>
    </Section>
  );
}