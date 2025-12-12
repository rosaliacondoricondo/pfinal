import ProductCard from '../components/ProductCard';
import AccessoriesBanner from '../components/AccessoriesBanner';
import { useTranslation } from 'react-i18next';

export default function Accessories() {
  const { t } = useTranslation();

  const products = [
    { image: '/Modulo3/img/productos33_24043.jpg', title: t('products.porta1'), price: '$U 160' },
    { image: '/Modulo3/img/productos33_16843.jpg', title: t('products.grip'), price: '$U 177,16' },
    { image: '/Modulo3/img/productos31_25975.jpg', title: t('products.kit'), price: '$U 198', soldOut: true },
    { image: '/Modulo3/img/productos33_22803.jpg', title: t('products.porta2'), price: '$U 240' }
  ];

  return (
    <div className="container">
      
      <AccessoriesBanner 
        image="/Modulo3/img/presentaciones0_8109.jpg" 
        text={t('home.headline')} 
      />

      {/* Título traducido */}
      <h3 style={{ margin: '16px 0' }}>{t('home.headline')}</h3>

      
      <div className="grid grid-4">
        {products.map((p, index) => (
          <ProductCard key={index} {...p} />
        ))}
      </div>
    </div>
  );
}
