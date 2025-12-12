import { useTranslation } from 'react-i18next';

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const setLng = (lng: 'es' | 'en') => { i18n.changeLanguage(lng); localStorage.setItem('lng', lng); };
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <button className="button" onClick={() => setLng('es')}>{t('lang.es')}</button>
      <button className="button" onClick={() => setLng('en')}>{t('lang.en')}</button>
    </div>
  );
}
