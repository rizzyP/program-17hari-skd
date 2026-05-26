import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { DayDetail } from './pages/DayDetail';

export default function App() {
  return (
    <BrowserRouter>
      <div className="max-w-[430px] mx-auto min-h-screen relative">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/day/:dayId" element={<DayDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
