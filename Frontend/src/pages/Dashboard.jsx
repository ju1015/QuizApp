import './Dashboard.css';

function Dashboard({ user, onLogout }) {
  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">🎉 Welcome, {user?.name}!</h1>
      <p className="dashboard-subtitle">Quiz dashboard coming soon…</p>
      <button
        onClick={onLogout}
        className="logout-button"
      >
        Log out
      </button>
    </div>
  );
}

export default Dashboard;
