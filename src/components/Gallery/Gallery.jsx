
import React, { useState, useEffect } from "react";
import styled from "styled-components";


const Section = styled.section`
  max-width: 1200px;
  margin: 26px auto;
  padding: 0 24px;
`;
const Title = styled.h2`
  margin: 8px 0 16px;
  font-size: 24px;
  color: #333;
`;
const PhotoContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 250px;
  perspective: 1000px;
  position: relative; 
  padding: 0 50px; 
`;
const Img = styled.img`
  width: 500px; 
  height: 210px; 
  object-fit: cover;
  border-radius: 10px;
  position: absolute;
  transition: transform 0.6s ease-in-out, opacity 0.6s, z-index 0s 0.3s; 
  box-shadow: 0 12px 25px rgba(0,0,0,0.15);
  
  &:nth-child(1) {
    transform: translateX(-420px) scale(0.7); 
    opacity: 0.5;
    z-index: 1;
  }
  &:nth-child(2) {
    transform: translateX(-220px) scale(0.9); 
    opacity: 0.8;
    z-index: 2;
  }
  &:nth-child(3) {
    transform: scale(1.1); 
    z-index: 3;
  }
  &:nth-child(4) {
    transform: translateX(220px) scale(0.9);
    opacity: 0.8;
    z-index: 2;
  }
  &:nth-child(5) {
    transform: translateX(420px) scale(0.7);
    opacity: 0.5;
    z-index: 1;
  }
`;

export default function Gallery() {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    const fetchPhotos = async () => {
      const PEXELS_API_KEY = 'hJ7UAQELgZrA9mEhBhhMWuDBlbpERYkluEd1C9aHukMtSloVZ6wIFFjq'; 
      try {
        const response = await fetch('https://api.pexels.com/v1/search?query=yosemite valley&per_page=5&orientation=landscape', {
          headers: { Authorization: PEXELS_API_KEY }
        });
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        setPhotos(data.photos);
      } catch (error) {
        console.error("Error fetching photos from Pexels:", error);
      }
    };
    fetchPhotos();
  }, []);

  return (
    <Section>
      <Title>Beautiful nature</Title>
      <PhotoContainer>
        {photos.slice(0, 5).map(photo => (
          <Img key={photo.id} src={photo.src.large} alt={photo.alt} />
        ))}
      </PhotoContainer>
    </Section>
  );
}
