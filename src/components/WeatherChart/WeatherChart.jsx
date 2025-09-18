
import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import Chart from "chart.js/auto";
import { fetchHourly } from "../../api/weather";

const Section = styled.section`
  max-width: 1200px;
  margin: 18px auto;
  padding: 0 24px;
`;
const Card = styled.div`
  background: #f0f3f8;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 8px 20px rgba(0,0,0,.08);
`;
const Title = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0 0 16px 0;
`;

export default function WeatherChart({ city }) {
  const ref = useRef(null);
  const chartRef = useRef(null);
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!city) return;
    (async () => {
      const h = await fetchHourly(city);
      setData(h.hours);
    })();
  }, [city]);

  useEffect(() => {
    if (!ref.current || !data) return;
    if (chartRef.current) chartRef.current.destroy();

    chartRef.current = new Chart(ref.current, {
      type: "line",
      data: {
        labels: data.map((h, i) => {
          const hour = h.t.getHours();
          if (i === 0) {
            return h.t.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
          }
          return `${hour % 12 === 0 ? 12 : hour % 12} ${hour < 12 ? 'am' : 'pm'}`;
        }),
        datasets: [{
          data: data.map(h => h.temp),
          borderColor: "#ff9900",
          backgroundColor: "rgba(255, 153, 0, 0.1)",
          tension: 0.4,
          fill: true,
          pointRadius: 0,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            enabled: true,
            backgroundColor: '#333',
            titleColor: '#fff',
            bodyColor: '#fff',
          }
        },
        scales: {
          y: {
            border: { display: false },
            grid: { color: '#e0e0e0' },
            ticks: {
              color: "#999",
              callback: (value) => `${value}°C`
            }
          },
          x: {
            border: { display: false },
            grid: { display: false },
            ticks: { color: "#999" }
          },
        },
      },
    });
  }, [data]);

  if (!city) return null;
  return (
    <Section>
      <Card>
        <Title>Hourly forecast</Title>
        <div style={{ width: "100%", height: "250px" }}>
          <canvas ref={ref} />
        </div>
      </Card>
    </Section>
  );
}