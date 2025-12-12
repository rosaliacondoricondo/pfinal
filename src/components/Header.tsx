import { NavLink } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import LanguageSwitcher from './LanguageSwitcher';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';

export default function Header() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <header style={{ borderBottom: '1px solid #e5e5e5', padding: '12px 0' }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        
          <img src="/Modulo3/img/foto30_113.png" alt="ROCKBROS" className="hide-on-mobile" style={{ height: 200 }} />
          
          {/* Buscar */}
<div className="hide-on-mobile" style={{ flexGrow: 1, display: 'flex', justifyContent: 'flex-end' }}>
  <div style={{ position: 'relative', width: '100%', maxWidth: 700 }}>
    <span style={{
      position: 'absolute',
      left: 16,
      top: '50%',
      transform: 'translateY(-50%)',
      fontSize: 20,
      color: '#111111ff'
    }}>
      🔍
    </span>
    <input
      type="text"
      placeholder="Buscar..."
      style={{
        padding: '14px 16px 14px 40px',  // espacio para la lupa a la izquierda
        borderRadius: 8,
        border: '2px solid #00c853',
        outline: 'none',
        width: '100%',
        fontSize: 20
      }}
    />
  </div>
</div>


        </div>

        {/* Menú  */}
        <nav style={{
          backgroundColor: '#00c853',
          display: 'flex',
          gap: 16,
          padding: '12px 16px',
          overflowX: 'auto',
          whiteSpace: 'nowrap',
          borderRadius: 8,
          width: '100%'
        }}>
          <NavLink to="/" style={linkStyle}>{t('menu.motoAccessories')}</NavLink>
          <NavLink to="/accessories" style={linkStyle}>{t('menu.accessories')}</NavLink>
          <NavLink to="/clothing" style={linkStyle}>{t('menu.clothing')}</NavLink>
          <NavLink to="/gear" style={linkStyle}>{t('menu.gear')}</NavLink>
          <NavLink to="/bike-parts" style={linkStyle}>{t('menu.bikeParts')}</NavLink>
          <NavLink to="/offers" style={linkStyle}>{t('menu.offers')}</NavLink>
          <NavLink to="/contact" style={linkStyle}>{t('menu.contact')}</NavLink>
          <NavLink to="/submitted" style={linkStyle}>{t('menu.submitted')}</NavLink>
        </nav>

        {/* Idioma y tema */}
        <div style={{ display: 'flex', gap: 8 }}>
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

const linkStyle = {
  color: 'white',
  fontWeight: 500,
  textDecoration: 'none',
  padding: '8px 12px',
  borderRadius: '6px',
  transition: 'background 0.3s ease',
  display: 'inline-block'
};
