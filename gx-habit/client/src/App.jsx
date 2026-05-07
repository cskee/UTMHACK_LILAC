import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import AICoach from './pages/AICoach';
import AutoShield from './pages/AutoShield';
import Gamification from './pages/Gamification';
import AddTransaction from './pages/AddTransaction';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/add-transaction" element={<AddTransaction />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="coach" element={<AICoach />} />
          <Route path="autoshield" element={<AutoShield />} />
          <Route path="gamification" element={<Gamification />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
