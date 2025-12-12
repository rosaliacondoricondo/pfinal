import { useTranslation } from 'react-i18next';

type Props = {
  image: string;
  title: string;
  price: string;
  soldOut?: boolean;
};

export default function ProductCard({ image, title, price, soldOut }: Props) {
  const { t } = useTranslation();
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <img
        src={image}
        alt={title}
        style={{
          width: '100%',
          height: 250,            
          objectFit: 'cover',     
          borderRadius: 8,
          flexShrink: 0
        }}
      />
      <h4 style={{ margin: '10px 0', flexGrow: 0 }}>{title}</h4>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 'auto'      
        }}
      >
        <span className="price">{price}</span>
        {soldOut ? (
          <span className="badge">{t('product.soldout')}</span>
        ) : (
          <button className="button">{t('product.add')}</button>
        )}
      </div>
    </div>
  );
}
