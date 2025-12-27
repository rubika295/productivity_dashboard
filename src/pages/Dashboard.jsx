import { useNavigate } from 'react-router-dom';
import TaskManager from '../components/TaskManager';
import Timer from '../components/Timer';
import Notes from '../components/Notes';

const Dashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="header">
        <h1>Productivity Dashboard</h1>
        <div>
          <span>Welcome, {user.name}!</span>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="dashboard-grid">
        <TaskManager />
        <Timer />
        <Notes />
      </div>
    </div>
  );
};

export default Dashboard;