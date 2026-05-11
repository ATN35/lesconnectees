
"use client";

import Image from "next/image";
import DynamicBackground from "./components/DynamicBackground";
import PartenairesCarousel from "./components/PartenairesCarousel";
import { useRef, useEffect, useState } from "react";


// --- Animation mot du h1 ---
const words = [
  { txt: "toutes", className: "w-purple" },
  { txt: "chacune", className: "w-teal" },
  { txt: "les femmes", className: "w-coral" },
  { txt: "les mères", className: "w-pink" },
  { txt: "les aînées", className: "w-amber" },
  { txt: "les jeunes", className: "w-blue" },
  { txt: "toutes", className: "w-purple" }, // pour boucle fluide
];

function WordSlot() {
  const [current, setCurrent] = useState(0);
  const slotRef = useRef<HTMLSpanElement>(null);
  const trackRef = useRef<HTMLSpanElement>(null);

  // Ajuste la largeur du slot pour éviter les sauts
  useEffect(() => {
    function setWidthAndHeight() {
      if (!trackRef.current || !slotRef.current) return;
      let maxW = 0;
      let maxH = 0;
      const items = Array.from(trackRef.current.querySelectorAll('.word-item'));
      items.forEach(el => {
        const rect = (el as HTMLElement).getBoundingClientRect();
        if (rect.width > maxW) maxW = rect.width;
        if (rect.height > maxH) maxH = rect.height;
      });
      slotRef.current.style.width = maxW + 'px';
      slotRef.current.style.height = maxH + 'px';
    }
    setWidthAndHeight();
    window.addEventListener('resize', setWidthAndHeight);
    return () => window.removeEventListener('resize', setWidthAndHeight);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(c => (c + 1) % (words.length - 1));
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  // Calculer la hauteur réelle d’un item pour un scroll fluide en pixels
  const [itemHeight, setItemHeight] = useState(0);
  useEffect(() => {
    if (trackRef.current) {
      const first = trackRef.current.querySelector('.word-item');
      if (first) setItemHeight((first as HTMLElement).offsetHeight);
    }
  }, [trackRef, words]);

  return (
    <span
      className="word-slot"
      ref={slotRef}
      aria-live="polite"
      aria-atomic="true"
      style={{ position: 'relative', overflow: 'hidden', display: 'inline-flex', alignItems: 'center', verticalAlign: 'middle' }}
    >
      <span
        className="word-track"
        ref={trackRef}
        style={{
          display: 'flex',
          flexDirection: 'column',
          transition: 'transform 0.7s cubic-bezier(.77,0,.18,1)',
          willChange: 'transform',
          transform: `translateY(-${current * itemHeight}px)`
        }}
      >
        {words.map((w, i) => (
          <span
            className={`word-item ${w.className}`}
            key={i}
            style={{
              display: 'block',
              whiteSpace: 'nowrap',
              padding: '2px 20px',
              borderRadius: 10,
              lineHeight: 1.12,
              fontStyle: 'italic',
              fontWeight: 700,
              fontSize: 'inherit',
            }}
          >
            {w.txt}
          </span>
        ))}
      </span>
    </span>
  );
}

export default function HomePage() {
  const imgContainerRef = useRef<HTMLDivElement>(null);

  return (
    <div style={{ position: 'relative', minHeight: '100vh', width: '100vw', overflowX: 'hidden', zIndex: 1 }}>
      <DynamicBackground />
      <section style={{ position: 'relative', width: '100vw', minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', paddingTop: 80, paddingBottom: '3vw', zIndex: 2 }}>
        <div
          ref={imgContainerRef}
          style={{
            width: '100vw',
            maxWidth: '100vw',
            minHeight: 'min(70vh, 600px)',
            height: 'calc(100vh - 120px)',
            maxHeight: '100vh',
            overflow: 'hidden',
            margin: 0,
            borderRadius: 0,
            boxShadow: '0 8px 48px 0 rgba(224,92,47,0.10)',
            position: 'relative',
            display: 'block',
            transition: 'box-shadow .4s',
          }}
          className="img-zoom-container"
        >
          <h1
            style={{
              position: 'absolute',
              top: 0,
              left: '50%',
              transform: 'translateX(-50%)',
              margin: 0,
              padding: '2.2vw 2vw 0.7vw 2vw',
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(2.1rem, 5vw, 3.7rem)',
              fontWeight: 900,
              textAlign: 'center',
              letterSpacing: '-1.5px',
              zIndex: 10,
              color: '#f2f0fd',
              lineHeight: 1.13,
              maxWidth: '96vw',
              userSelect: 'none',
              background: 'none',
              borderRadius: 0,
              boxShadow: 'none',
              textShadow: '0 4px 32px rgba(0,0,0,0.22)',
              filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.10))',
              alignSelf: 'center',
              whiteSpace: 'nowrap',
            }}
          >
            Le numérique, pour <WordSlot /> — <span className="h1-accent" style={{ color: '#7F77DD', fontWeight: 700 }}>sans exception.</span>
          </h1>
          <Image
            src="/ecolieres-femmes.jpeg"
            alt="Jeunes femmes écolières - Les Connectées"
            width={2560}
            height={1200}
            style={{
              width: '100vw',
              height: '100%',
              minHeight: 'min(70vh, 600px)',
              maxHeight: '100vh',
              objectFit: 'cover',
              borderRadius: 0,
              display: 'block',
              willChange: 'transform',
            }}
            className="img-zoom"
            priority
          />
        </div>
        <style>{`
          /* H1 animé */
          .h1-line2 {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 16px;
            margin-top: 6px;
            flex-wrap: wrap;
          }
          .word-slot {
            position: relative;
            height: 1.12em;
            overflow: hidden;
            display: inline-flex;
            align-items: center;
          }
          .word-track {
            display: flex;
            flex-direction: column;
            transition: transform .6s cubic-bezier(.77,0,.18,1);
          }
          .word-item {
            display: block;
            white-space: nowrap;
            padding: 2px 20px;
            border-radius: 10px;
            line-height: 1.12;
            font-style: italic;
            font-weight: 700;
            font-size: inherit;
          }
          .w-purple { background: rgba(83,74,183,.25);  color: #C4BFFE; }
          .w-teal   { background: rgba(29,158,117,.2);  color: #5DCAA5; }
          .w-coral  { background: rgba(216,90,48,.2);   color: #F0997B; }
          .w-pink   { background: rgba(212,83,126,.2);  color: #ED93B1; }
          .w-amber  { background: rgba(186,117,23,.2);  color: #F5C369; }
          .w-blue   { background: rgba(55,138,221,.18); color: #85B7EB; }

          /* Zoom image */
          @keyframes zoomAuto {
            0% { transform: scale(1); }
            50% { transform: scale(1.02); }
            100% { transform: scale(1); }
          }
          .img-zoom {
            animation: zoomAuto 16s ease-in-out infinite;
            transition: box-shadow .7s;
          }
        `}</style>
      </section>
      <div style={{ marginTop: 64 }}>
        <PartenairesCarousel />
      </div>
      <div style={{ width: '100%', display: 'flex', justifyContent: 'center', margin: '40px 0' }}>
        <Image
          src="/image.png"
          alt="Illustration Les Connectées"
          width={600}
          height={400}
          style={{ maxWidth: '90vw', width: '100%', height: 'auto', borderRadius: 18, boxShadow: '0 4px 32px rgba(0,0,0,0.10)' }}
          priority={false}
        />
      </div>
    </div>
  );
}
