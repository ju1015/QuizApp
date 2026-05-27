import { useParams, useNavigate } from 'react-router-dom';
import './TopicLevels.css';
import axios from 'axios';

const LEVELS = [
  { id: 'beginner', name: 'Beginner', icon: '🌱', description: 'Start your journey with fundamental questions.', color: 'rgba(34, 197, 94, 0.15)', borderColor: 'rgba(34, 197, 94, 0.4)' },
  { id: 'medium', name: 'Medium', icon: '🔥', description: 'Test your knowledge with challenging questions.', color: 'rgba(245, 158, 11, 0.15)', borderColor: 'rgba(245, 158, 11, 0.4)' },
  { id: 'hard', name: 'Hard', icon: '⚡', description: 'Push your limits with expert-level questions.', color: 'rgba(239, 68, 68, 0.15)', borderColor: 'rgba(239, 68, 68, 0.4)' },
  { id: 'miscellaneous', name: 'Miscellaneous', icon: '🎲', description: 'A mix of surprising and tricky questions.', color: 'rgba(168, 85, 247, 0.15)', borderColor: 'rgba(168, 85, 247, 0.4)' },
];

function TopicLevels() {
  const { topicId } = useParams();
  const navigate = useNavigate();

  // capitalize topic name for display
  const topicName = topicId.charAt(0).toUpperCase() + topicId.slice(1);

  const handleSelectLevel = async(levelId) => {
    // Navigate to quiz page (to be implemented next)
    console.log(`Selected ${levelId} for ${topicId}`);
    // navigate(`/quiz/${topicId}/${levelId}`);
    const res=await axios.post(`http://localhost:3000/api/quiz/start`,{topic:topicId,level:levelId},{
      headers:{
        "Content-Type": "application/json"
      },
      withCredentials:true
    });
    if(res.status==200){
      navigate(`/quiz/${topicId}/${levelId}`);
    }
  };

  return (
    <div className="levels-container">
      <header className="levels-header">
        <button className="back-button" onClick={() => navigate('/dashboard')}>
          ← Back to Topics
        </button>
        <h1 className="levels-title">{topicName} Quiz</h1>
        <p className="levels-subtitle">Select your difficulty level</p>
      </header>

      <main className="levels-content">
        <div className="levels-grid">
          {LEVELS.map(level => (
            <div 
              key={level.id} 
              className="level-card"
              style={{
                '--hover-bg': level.color,
                '--hover-border': level.borderColor,
              }}
              onClick={() => handleSelectLevel(level.id)}
            >
              <span className="level-icon">{level.icon}</span>
              <h3 className="level-name">{level.name}</h3>
              <p className="level-desc">{level.description}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default TopicLevels;
