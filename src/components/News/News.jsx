
import React, { useState, useEffect } from "react";
import styled from "styled-components";

const Wrap = styled.section`max-width:1200px; margin:26px auto; padding:0 24px;`;
const Grid = styled.div`
  display:grid; grid-template-columns:repeat(4,1fr); gap:14px;
  @media (max-width:1199px){grid-template-columns:repeat(2,1fr);}
  @media (max-width:767px){grid-template-columns:1fr;}
`;
const Card = styled.div`background:#fff; padding:8px; border-radius:10px; box-shadow:0 12px 30px rgba(0,0,0,.12);`;
const Img = styled.div`height:110px; background:#f0f0f0; border-radius:8px; margin-bottom:8px; overflow:hidden; img{width:100%; height:100%; object-fit:cover;}`;
const Caption = styled.div`font-size:12px; color:#444;`;
const Button = styled.button`
  background:#ff9900; color: #fff; border:0; border-radius:10px; 
  padding:8px 14px; cursor:pointer; font-weight: 600;
`;
const Title = styled.h2`margin:8px 0 16px; font-size: 24px; color: #333;`;

export default function News(){
  const [articles, setArticles] = useState([]);
  const [visibleCount, setVisibleCount] = useState(4);
  const MAX_ARTICLES = 20;
  useEffect(() => {
    const fetchNews = async () => {
      const API_KEY = '1257b0a1bb01addd52778ba03d92c625';
      const url = `https://gnews.io/api/v4/search?q=pets&lang=en&max=${MAX_ARTICLES}&token=${API_KEY}`;
      try {
        const response = await fetch(url);
        const data = await response.json();
        setArticles(data.articles || []);
      } catch (error) {
        console.error("Error fetching news:", error);
      }
    };
    fetchNews();
  }, []);
  const handleSeeMore = () => {
    if (visibleCount >= MAX_ARTICLES) {
      setVisibleCount(4); 
    } else {
      setVisibleCount(prev => prev + 4); 
    }
  };

  return (
    <Wrap>
      <Title>Interacting with our pets</Title>
      <Grid>
        {articles.slice(0, visibleCount).map((n, i) => (
          <Card key={i}>
            <Img><img src={n.image} alt="news" /></Img>
            <Caption>{n.title}</Caption>
          </Card>
        ))}
      </Grid>
      {articles.length > 0 && (
        <div style={{ marginTop: 12, textAlign: "left" }}>
          <Button onClick={handleSeeMore}>
            {visibleCount >= MAX_ARTICLES ? 'Show less' : 'See more'}
          </Button>
        </div>
      )}
    </Wrap>
  );
}