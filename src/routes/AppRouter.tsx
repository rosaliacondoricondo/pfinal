import { Route, Routes } from 'react-router-dom';
import Home from '../pages/Home';
import Accessories from '../pages/Accessories';
import Offers from '../pages/Offers';
import ContactForm from '../pages/ContactForm';
import SubmittedData from '../pages/SubmittedData';

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/accessories" element={<Accessories />} />
      <Route path="/offers" element={<Offers />} />
      <Route path="/contact" element={<ContactForm />} />
      <Route path="/submitted" element={<SubmittedData />} />
    </Routes>
  );
}
