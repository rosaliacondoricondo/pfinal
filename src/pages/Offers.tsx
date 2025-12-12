import ProductCard from '../components/ProductCard';
import { useTranslation } from 'react-i18next';

export default function Offers() {
  const { t } = useTranslation();

  
  const products = [
    { image: '/Modulo3/img/productos31_25942.jpg', title: t('offers.helmet'), price: '$U 320' },
    { image: '/Modulo3/img/productos33_16843.jpg', title: t('offers.gloves'), price: '$U 110' },
    { image: '/Modulo3/img/productos33_24043.jpg', title: t('offers.glasses'), price: '$U 180' }
  ];

  return (
    <div className="container">
      {/* Título traducido */}
      <h3 style={{ margin: '16px 0' }}>{t('menu.offers')}</h3>

      {/* Grid de productos */}
      <div className="grid grid-4">
        {products.map((p, index) => (
          <ProductCard key={index} {...p} />
        ))}
      </div>
    </div>
  );
}
