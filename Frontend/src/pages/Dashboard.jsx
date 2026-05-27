import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const TOPICS = [
  { id: 'physics', name: 'Physics', icon: '⚛️', color: 'rgba(59, 130, 246, 0.15)', borderColor: 'rgba(59, 130, 246, 0.3)' },
  { id: 'chemistry', name: 'Chemistry', icon: '🧪', color: 'rgba(16, 185, 129, 0.15)', borderColor: 'rgba(16, 185, 129, 0.3)' },
  { id: 'maths', name: 'Mathematics', icon: '📐', color: 'rgba(239, 68, 68, 0.15)', borderColor: 'rgba(239, 68, 68, 0.3)' },
  { id: 'geography', name: 'Geography', icon: '🌍', color: 'rgba(245, 158, 11, 0.15)', borderColor: 'rgba(245, 158, 11, 0.3)' },
  { id: 'lifesciences', name: 'Life Sciences', icon: '🧬', color: 'rgba(139, 92, 246, 0.15)', borderColor: 'rgba(139, 92, 246, 0.3)' },
  { id: 'history', name: 'History', icon: '🏺', color: 'rgba(236, 72, 153, 0.15)', borderColor: 'rgba(236, 72, 153, 0.3)' },
];

function Dashboard({ user, onLogout }) {
  const navigate = useNavigate();


  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Welcome back, {user?.name}! 👋</h1>
          <p className="dashboard-subtitle">What would you like to learn today?</p>
        </div>
        <button onClick={onLogout} className="logout-button">
          Log out
        </button>
      </header>

      <main className="dashboard-content">
        <h2 className="section-title">Explore Topics</h2>
        <div className="topics-grid">
          {TOPICS.map(topic => (
            <div 
              key={topic.id} 
              className="topic-card"
              style={{
                '--hover-bg': topic.color,
                '--hover-border': topic.borderColor,
              }}
              onClick={() => navigate(`/topic/${topic.id}/levels`)}
            >
              <span className="topic-icon">{topic.icon}</span>
              <h3 className="topic-name">{topic.name}</h3>
              <button className="start-quiz-btn">Start Quiz</button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
