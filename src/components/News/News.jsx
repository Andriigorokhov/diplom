import React from "react";
import styled from "styled-components";

const Wrap = styled.section`max-width:1200px; margin:26px auto; padding:0 24px;`;
const Grid = styled.div`
  display:grid; grid-template-columns:repeat(4,1fr); gap:14px;
  @media (max-width:1199px){grid-template-columns:repeat(2,1fr);}
  @media (max-width:767px){grid-template-columns:1fr;}
`;
const Card = styled.div`background:#fff; padding:8px; border-radius:10px; box-shadow:0 12px 30px rgba(0,0,0,.12);`;
const Img = styled.div`height:110px; background:#ddd; border-radius:8px; margin-bottom:8px; overflow:hidden; img{width:100%; height:100%; object-fit:cover;}`;
const Caption = styled.div`font-size:12px; color:#444;`;

const items = [
  {img:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80", text:"Rescue pups pose as ghosts in festive photo shoot"},
  {img:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80", text:"Cat interrupts morning coffee on sunny Washington morning"},
  {img:"https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&w=800&q=80", text:"New study finds dogs pay more attention to women"},
  {img:"https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=800&q=80", text:"Petting dogs gives health benefit, even if they are not yours"}
];

export default function News(){
  return (
    <Wrap id="who">
      <h4 style={{margin:"8px 0 12px", color:"#fff"}}>Interacting with our pets</h4>
      <Grid>
        {items.map((n,i)=>(
          <Card key={i}>
            <Img><img src={n.img} alt="news" /></Img>
            <Caption>{n.text}</Caption>
          </Card>
        ))}
      </Grid>
      <div style={{marginTop:12, textAlign:"left"}}>
        <button style={{background:"#fff", border:0, borderRadius:10, padding:"8px 14px", cursor:"pointer"}}>See more</button>
      </div>
    </Wrap>
  );
}
