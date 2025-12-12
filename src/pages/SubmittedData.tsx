import { useFormData } from '../context/FormContext';
import { useTranslation } from 'react-i18next';

export default function SubmittedData() {
  const { data } = useFormData();
  const { t } = useTranslation();

  return (
    <div className="container">
      {/* Título traducido */}
      <h3 style={{ margin: '16px 0' }}>{t('menu.submitted')}</h3>

      {data ? (
        <div className="card">
          <p><strong>{t('form.name')}:</strong> {data.name}</p>
          <p><strong>{t('form.email')}:</strong> {data.email}</p>
          <p><strong>{t('form.message')}:</strong> {data.message}</p>
        </div>
      ) : (
        <p className="card">{t('form1.noData')}</p>
      )}
    </div>
  );
}
