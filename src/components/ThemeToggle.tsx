import { useTheme } from '../context/ThemeContext';
import { useTranslation } from 'react-i18next';

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const { t } = useTranslation();
  return (
    <button className="button" onClick={toggle} aria-label="toggle theme">
      {theme === 'light' ? t('theme.dark') : t('theme.light')}
    </button>
  );
}
