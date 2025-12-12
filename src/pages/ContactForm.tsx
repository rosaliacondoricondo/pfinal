import { useState } from 'react';
import { useFormData } from '../context/FormContext';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function ContactForm() {
  const { setData } = useFormData();
  const nav = useNavigate();
  const { t } = useTranslation();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setData({ name, email, message });
    nav('/submitted');
  };

  return (
    <div className="container">
      <h3 style={{ margin: '16px 0' }}>{t('form.title')}</h3>
      <form className="card" onSubmit={submit} style={{ display: 'grid', gap: 12 }}>
        <label>
          {t('form.name')}
          <input value={name} onChange={e => setName(e.target.value)} required
            style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #ddd' }} />
        </label>
        <label>
          {t('form.email')}
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
            style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #ddd' }} />
        </label>
        <label>
          {t('form.message')}
          <textarea value={message} onChange={e => setMessage(e.target.value)} rows={4}
            style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #ddd' }} />
        </label>
        <button className="button" type="submit">{t('form.submit')}</button>
      </form>
    </div>
  );
}
