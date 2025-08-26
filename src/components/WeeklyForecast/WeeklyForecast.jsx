
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { fetchWeekly } from "../../api/weather"; 
const Section = styled.section`
  max-width:1200px;
  margin:18px auto;
  padding:0 24px;
`;
const Card = styled.div`
  background:#fff;
  border-radius:12px;
  padding:12px;
  box-shadow:0 12px 30px rgba(0,0,0,.12);
`;
const Row = styled.div`
  display: grid;
  grid-template-columns: 80px 1fr 90px 90px; /* День | Статус | DayTemp | NightTemp */
  align-items: center;
  gap: 12px;
  padding: 10px;
  border-radius: 12px;
  background: #f7f7f7;
  &:not(:last-child){ margin-bottom: 10px; }
  @media (max-width: 480px) {
    grid-template-columns: 1fr 1fr;
    grid-auto-rows: auto;
  }
`;
const Day = styled.div`
  font-weight: 700;
  color: #222;
`;
const Status = styled.div`
  display:flex;
  align-items:center;
  gap:8px;
  color:#444;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;
const Icon = styled.img`
  width:28px;
  height:28px;
  object-fit:contain;
`;
const Temp = styled.div`
  text-align: right;
  font-weight: 600;
  color:#333;

  @media (max-width:480px){
    text-align: right;
  }
`;
export default function WeeklyForecast({ city }) {
  const [days, setDays] = useState(null);

  useEffect(() => {
    if (!city) return;
    let mounted = true;
    (async () => {
      try {
        const res = await fetchWeekly(city);
        if (!mounted) return;
       
        setDays(res?.days || []);
      } catch (err) {
        console.error("WeeklyForecast load error:", err);
        setDays([]);
      }
    })();
    return () => { mounted = false; };
  }, [city]);

  if (!city) return null;
  if (!days) return (
    <Section>
      <Card>Loading...</Card>
    </Section>
  );

  return (
    <Section>
      <Card>
        {days.map((d, i) => {
          const ts = (d.dt && d.dt < 1e12) ? d.dt * 1000 : d.dt || Date.now();
          const weekday = new Date(ts).toLocaleDateString("en-US", { weekday: "short" });
          const icon = d.weather?.[0]?.icon || "01d";
          const cond = d.weather?.[0]?.main || "—";
          return (
            <Row key={i}>
              <Day>{weekday}</Day>

              <Status>
                <Icon src={`https://openweathermap.org/img/wn/${icon}.png`} alt={cond} />
                <span title={cond}>{cond}</span>
              </Status>

              <Temp>Day: {Math.round(d.temp?.day ?? d.temp ?? 0)}°C</Temp>
              <Temp>Night: {Math.round(d.temp?.night ?? 0)}°C</Temp>
            </Row>
          );
        })}
      </Card>
    </Section>
  );
}
