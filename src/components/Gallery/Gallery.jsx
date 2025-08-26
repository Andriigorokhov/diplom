import React, { useRef } from "react";
import styled from "styled-components";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const Section = styled.section`max-width:1200px; margin:26px auto; padding:0 24px; color:#fff;`;
const Track = styled.div`
  display:flex; gap:12px; overflow:auto; scroll-behavior:smooth; padding-bottom:6px;
  &::-webkit-scrollbar{height:8px;} &::-webkit-scrollbar-thumb{background:#555; border-radius:8px;}
`;
const Img = styled.img`height:120px; border-radius:10px; flex:0 0 auto;`;
const Controls = styled.div`display:flex; gap:8px; margin-top:10px;`;
const Btn = styled.button`background:#fff; border:0; border-radius:10px; padding:8px 10px; cursor:pointer;`;
const photos = [
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1443890923422-7819ed4101c0?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?q=80&w=1000&auto=format&fit=crop",
];
export default function Gallery(){
  const ref=useRef(null);
  return (
    <Section id="menu">
      <h4 style={{margin:"8px 0 12px"}}>Beautiful nature</h4>
      <Track ref={ref}>
        {photos.map((src,i)=>(<Img key={i} src={src} alt="nature" />))}
      </Track>
      <Controls>
        <Btn onClick={()=>ref.current.scrollBy({left:-300,behavior:"smooth"})}><FiChevronLeft/></Btn>
        <Btn onClick={()=>ref.current.scrollBy({left:300,behavior:"smooth"})}><FiChevronRight/></Btn>
      </Controls>
    </Section>
  );
}
