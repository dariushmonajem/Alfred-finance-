import { Route, Routes } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import Home from './pages/Home';
import Chat from './pages/Chat';
import Receipt from './pages/Receipt';
import Voice from './pages/Voice';
import Calendar from './pages/Calendar';
import Reports from './pages/Reports';
import { ComingSoon } from './pages/ComingSoon';

export default function App() {
  return (
    <Routes>
      {/* full screen, without the bottom nav (as in the mockup) */}
      <Route path="chat" element={<Chat />} />
      <Route path="receipt" element={<Receipt />} />
      <Route path="voice" element={<Voice />} />
      <Route element={<AppShell />}>
        <Route index element={<Home />} />
        <Route path="calendar" element={<Calendar />} />
        <Route path="reports" element={<Reports />} />
        <Route path="more" element={<ComingSoon title="بیشتر" note="تنظیمات بعداً اضافه می‌شود." />} />
        <Route path="*" element={<ComingSoon title="صفحه پیدا نشد" note="آدرس اشتباه است." />} />
      </Route>
    </Routes>
  );
}
