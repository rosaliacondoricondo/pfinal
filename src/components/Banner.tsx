import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';


const images = [
  'Modulo3/img/presentaciones0_8108.jpg',
  '/Modulo3/img/presentaciones0_8109.jpg',
  '/Modulo3/img/presentaciones0_8110.jpg'
];

export default function Banner() {
  const [idx, setIdx] = useState(0);
  const { t } = useTranslation();

  useEffect(() => {
    const id = setInterval(() => setIdx(i => (i + 1) % images.length), 3500);
    return () => clearInterval(id);
  }, []);

  return (
    <section style={{ position: 'relative', overflow: 'hidden', borderRadius: 12, height: 280, marginTop: 16 }}>
      {/* Imágenes con transición */}
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`banner-${i}`}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 600ms ease',
            opacity: i === idx ? 1 : 0
          }}
        />
      ))}

      {/* Texto y botón */}
      <div style={{
        position: 'absolute',
        inset: 'auto 0 0 0',
        padding: 16,
        background: 'linear-gradient(transparent, rgba(0,0,0,0.5))',
        color: '#fff'
      }}>
        <h2 style={{ margin: 0 }}>{t('banner.title')}</h2>
        <a href="/accessories" className="button" style={{ display: 'inline-block', marginTop: 8 }}>
          {t('banner.cta')}
        </a>
      </div>

    
      <div style={{
        position: 'absolute',
        bottom: 8,
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: 6
      }}>
        {images.map((_, i) => (
          <span
            key={i}
            onClick={() => setIdx(i)}
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: i === idx ? '#1c6d3eff' : '#fff',
              cursor: 'pointer',
              transition: 'background-color 0.3s ease'
            }}
          />
        ))}
      </div>
    </section>
  );
}
