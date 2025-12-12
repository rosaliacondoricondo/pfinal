type Props = {
  image?: string;   
  text?: string;    
};

export default function AccessoriesBanner({ image, text }: Props) {
  
  const images = [
    '/Modulo3/img/presentaciones0_8108.jpg',
    '/Modulo3/img/presentaciones0_8109.jpg',
    '/Modulo3/img/presentaciones0_8110.jpg'
  ];

  
  const backgroundImage = image || images[0];

  return (
    <div
      style={{
        width: '100%',
        height: 250,
        backgroundImage: `url(${backgroundImage})`, 
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderRadius: 8,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#9fb442ff',
        fontSize: 28,
        fontWeight: 'bold'
      }}
    >
      {text || 'Accesorios destacados 🚴'}
    </div>
  );
}
