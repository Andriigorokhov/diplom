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
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.12);

  /* щоб графік займав повністю ширину */
  display: flex;
  justify-content: center;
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
        labels: data.map((x) => `${x.t}:00`),
        datasets: [
          {
            label: "Hourly forecast",
            data: data.map((x) => x.temp),
            borderColor: "#F4A059",
            backgroundColor: "rgba(244,160,89,.25)",
            tension: 0.3,
            fill: true,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false, 
        layout: {
          padding: { left: 0, right: 0, top: 10, bottom: 10 },
        },
        scales: {
          y: { ticks: { color: "#666" } },
          x: { ticks: { color: "#666" } },
        },
        plugins: {
          legend: { labels: { color: "#333" } },
        },
      },
    });
  }, [data]);

  if (!city) return null;
  return (
    <Section>
      <Card>
        <div style={{ width: "100%", height: "300px" }}>
          <canvas ref={ref} />
        </div>
      </Card>
    </Section>
  );
}
