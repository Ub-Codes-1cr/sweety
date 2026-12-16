import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import LandingScreen from './screens/LandingScreen.jsx';
import RegisterScreen from './screens/RegisterScreen.jsx';
import TodayScreen from './screens/TodayScreen.jsx';
import ReportsScreen from './screens/ReportsScreen.jsx';
import ScheduleScreen from './screens/ScheduleScreen.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingScreen />} />
        <Route path="/register" element={<RegisterScreen />} />
        <Route path="/today" element={<TodayScreen />} />
        <Route path="/reports" element={<ReportsScreen />} />
        <Route path="/schedule" element={<ScheduleScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
