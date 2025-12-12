import Banner from '../components/Banner';
import ProductCard from '../components/ProductCard';
import { useTranslation } from 'react-i18next';
import {
  FaWhatsapp, FaMobileAlt, FaMapMarkerAlt,
  FaBuilding, FaTags, FaList, FaUser,
  FaPhone, FaStar, FaThLarge, FaGift, FaNewspaper
} from 'react-icons/fa';

export default function Home() {
  const { t } = useTranslation();
  return (
    <div className="container">
      <Banner />

      {/* Sección de productos  */}
      <div style={{ paddingBottom: 32 }}>
        <div
          className="grid grid-4"
          style={{ rowGap: 32, alignItems: 'stretch' }}
        >
          <ProductCard image="/Modulo3/img/productos31_25928.jpg" title={t('home.bolso')} price="$U 797.86" />
          <ProductCard image="/Modulo3/img/productos31_25942.jpg" title={t('home.mask')} price="$U 581" />
          <ProductCard image="/Modulo3/img/productos31_19658.jpg" title={t('home.gloves')} price="$U 944" />
          <ProductCard image="/Modulo3/img/productos31_25975.jpg" title={t('home.holder')} price="$U 824.40" soldOut />
        </div>
      </div>

      {/* Sección de categorías  */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: 24,
        marginTop: 32,
        flexWrap: 'wrap'
      }}>
        <div style={{ width: 200, textAlign: 'center' }}>
          <img src="/Modulo3/img/filename530.jpg" alt={t('categories.lentes')} style={{ width: '100%', borderRadius: 8 }} />
          <h4 style={{ marginTop: 8 }}></h4>
        </div>
        <div style={{ width: 200, textAlign: 'center' }}>
          <img src="/Modulo3/img/filename533.jpg" alt={t('categories.guantes')} style={{ width: '100%', borderRadius: 8 }} />
          <h4 style={{ marginTop: 8 }}></h4>
        </div>
        <div style={{ width: 200, textAlign: 'center' }}>
          <img src="/Modulo3/img/filename532.jpg" alt={t('categories.cascos')} style={{ width: '100%', borderRadius: 8 }} />
          <h4 style={{ marginTop: 8 }}></h4>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: 48 }}>
        <img src="/Modulo3/img/filename531.jpg" alt="Rockbros Logo" style={{ height: 350 }} />
        <p style={{ fontSize: 18, marginTop: 12 }}>
          {t('institutional.description')}
        </p>
      </div>

      {/*  email */}
      <div style={{ marginTop: 32, textAlign: 'center' }}>
        <h4>{t('newsletter.title')}</h4>
        <input
          type="email"
          placeholder={t('newsletter.placeholder')}
          style={{
            padding: '8px 12px',
            borderRadius: 6,
            border: '1px solid #ccc',
            width: '250px',
            marginRight: 8
          }}
        />
        <button style={{
          padding: '8px 16px',
          backgroundColor: '#00c853',
          color: '#fff',
          border: 'none',
          borderRadius: 6,
          cursor: 'pointer'
        }}>
          {t('newsletter.button')}
        </button>
      </div>

      {/* Información de contacto */}
      <div style={{ marginTop: 32, textAlign: 'center', fontSize: 14 }}>
        <p><strong>{t('contact.phone')}:</strong> {t('contact.phoneValue')}</p>
        <p><strong>{t('contact.schedule')}:</strong> {t('contact.scheduleValue')}</p>
        <p><strong>{t('contact.address')}:</strong> {t('contact.addressValue')}</p>
      </div>

      <footer style={{
        marginTop: 48,
        padding: '32px 16px',
        backgroundColor: '#f5f5f5',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: 24,
        fontSize: 14
      }}>
        <div>
          <h4 style={{ color: '#00c853', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 8 }}>
            <FaBuilding /> {t('footer.nosotros')}
          </h4>
          <p><FaPhone style={{ marginRight: 6 }} /> {t('footer.empresa')}</p>
          <p><FaPhone style={{ marginRight: 6 }} /> {t('footer.contacto')}</p>
        </div>
        <div>
          <h4 style={{ color: '#00c853', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 8 }}>
            <FaTags /> {t('footer.soluciones')}
          </h4>
          <p><FaStar style={{ marginRight: 6 }} /> {t('footer.destacados')}</p>
          <p><FaThLarge style={{ marginRight: 6 }} /> {t('footer.categorias')}</p>
          <p><FaNewspaper style={{ marginRight: 6 }} /> {t('footer.nuevos')}</p>
          <p><FaGift style={{ marginRight: 6 }} /> {t('footer.ofertas')}</p>
          <p><FaTags style={{ marginRight: 6 }} /> {t('footer.outlet')}</p>
        </div>
        <div>
          <h4 style={{ color: '#0f291aff', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 8 }}>
            <FaList /> {t('footer.ayuda')}
          </h4>
          <p><FaList style={{ marginRight: 6 }} /> {t('footer.condiciones')}</p>
        </div>
        <div>
          <h4 style={{ color: '#0c2014ff', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 8 }}>
            <FaUser /> {t('footer.micuenta')}
          </h4>
          <p><FaUser style={{ marginRight: 6 }} /> {t('footer.micuenta')}</p>
          <p><FaNewspaper style={{ marginRight: 6 }} /> {t('footer.boletin')}</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <FaWhatsapp size={24} color="#3a6d4fff" />
          <FaMobileAlt size={24} color="#225537ff" />
          <FaMapMarkerAlt size={24} color="#00c853" />
        </div>
      </footer>

      {/* Mensaje final */}
      <div style={{ textAlign: 'center', marginTop: 24, fontSize: 14 }}>
        <p>{t('finalMessage.thanks')}</p>
        <p>{t('finalMessage.copyright')}</p>
      </div>
    </div>
  );
}