import './styles/globals.css';
import './styles/theme.css';
import './i18n';
import Header from './components/Header';
import Footer from './components/Footer';
import AppRouter from './routes/AppRouter';

export default function App() {
  return (
    <>
      <Header />
      <main style={{ paddingBottom: 32 }}>
        <AppRouter />
      </main>
      <Footer />
    </>
  );
}
