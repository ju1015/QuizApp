import { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import axios from 'axios'
import LoginPage from './pages/LoginPage'
import Dashboard from './pages/Dashboard'
import TopicLevels from './pages/TopicLevels'
import './App.css'

axios.defaults.withCredentials = true;

function App() {
  const [user, setUser] = useState(null)
  const [isInitializing, setIsInitializing] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await axios.get('http://localhost:3000/api/auth/me');
        setUser(res.data.user);
      } catch (err) {
        setUser(null);
      } finally {
        setIsInitializing(false);
      }
    };
    checkAuth();
  }, []);

  const handleLogin = (userData) => {
    // userData = { id, name, email } from the backend response
    setUser(userData)
  }

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:3000/api/auth/logout');
    } catch (err) {
      console.error("Logout error", err);
    }
    setUser(null)
  }

  if (isInitializing) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', color: 'white' }}>Loading...</div>;
  }

  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />} />
      <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <LoginPage onLogin={handleLogin} />} />
      <Route path="/dashboard" element={user ? <Dashboard user={user} onLogout={handleLogout} /> : <Navigate to="/login" replace />} />
      <Route path="/topic/:topicId/levels" element={user ? <TopicLevels /> : <Navigate to="/login" replace />} />
    </Routes>
  )
}

export default App
