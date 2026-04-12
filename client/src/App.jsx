import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './components/Home';
import Roleplay from './components/Roleplay';
import Score from './components/Score';
import ThreeDBackground from './components/ThreeDBackground';

function App() {
  const [time, setTime] = useState(() =>
    new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    }),
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTime(
        new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      );
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="app-shell">
      <ThreeDBackground />
      <div className="digital-clock">{time}</div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/roleplay" element={<Roleplay />} />
        <Route path="/score" element={<Score />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
