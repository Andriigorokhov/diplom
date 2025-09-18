import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { AppProvider } from './context/AppContext';
import './index.css';
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AppProvider>
  </React.StrictMode>
);
async function fetchNaturePhotos() {  
    const gallery = document.querySelector('.nature-gallery');
    if (!gallery) return; 
    const apiKey = 'hJ7UAQELgZrA9mEhBhhMWuDBlbpERYkluEd1C9aHukMtSloVZ6wIFFjq';
    const query = 'Nature';
    const url = `https://api.pexels.com/v1/search?query=${query}&per_page=10`;
    try {
        const response = await fetch(url, {
            headers: {
                Authorization: apiKey
            }
        });
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        gallery.innerHTML = '';     
        data.photos.forEach(photo => {
            const img = document.createElement('img');
            img.src = photo.src.medium; 
            img.alt = photo.alt;
            gallery.appendChild(img);
        });
    } catch (error) {
        console.error('There was a problem with the fetch operation:', error);
       
        gallery.innerHTML = `<p>Failed to load images.</p>`;
    }
}
document.addEventListener('DOMContentLoaded', fetchNaturePhotos);
