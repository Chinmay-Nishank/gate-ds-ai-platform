import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { fetchApi } from '../api';
import './Dashboard.css';
import { Bell, TrendingUp, CheckCircle, BarChart2 } from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const dashData = await fetchApi('/users/dashboard');
        setData(dashData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (user) loadDashboard();
  }, [user]);

  if (!user) return <div className="text-center mt-4 text-danger">Please login to view dashboard.</div>;
  if (loading) return <div className="text-center mt-4">Loading dashboard...</div>;

  return (
    <div className="dashboard-container">
      <h1 className="gradient-text">Welcome, {data?.user_name}</h1>
      
      <div className="stats-section glass-card" style={{marginTop: '2rem'}}>
        <div className="stat-box">
          <CheckCircle size={32} className="stat-icon" />
          <h3 className="stat-number">{data?.total_tests_attempted || 0}</h3>
          <p className="stat-label">Tests Attempted</p>
        </div>
        <div className="stat-box">
          <TrendingUp size={32} className="stat-icon text-success" />
          <h3 className="stat-number">{data?.average_score_percentage || 0}%</h3>
          <p className="stat-label">Average Score</p>
        </div>
        <div className="stat-box">
          <BarChart2 size={32} className="stat-icon text-primary" />
          <h3 className="stat-number">#1</h3>
          <p className="stat-label">Current Rank</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="recent-attempts glass-card">
          <h3 className="mb-4">Recent Tests</h3>
          {data?.recent_attempts?.length === 0 ? (
            <p className="text-secondary">No tests taken yet.</p>
          ) : (
            <ul className="attempt-list">
              {data.recent_attempts.map((att, idx) => (
                <li key={idx} className="attempt-item">
                  <div>
                    <h4>{att.test_title}</h4>
                    <span className="text-secondary" style={{fontSize: '0.8rem'}}>{new Date(att.date).toLocaleDateString()}</span>
                  </div>
                  <div className="score-badge">
                    {att.score} / {att.total}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="notifications glass-card">
          <h3 className="mb-4 flex items-center gap-2"><Bell size={20}/> Exam Updates</h3>
          {data?.notifications?.length === 0 ? (
            <p className="text-secondary">No recent updates.</p>
          ) : (
            <div className="notif-list">
              {data.notifications.map((notif, idx) => (
                <div key={idx} className="notif-item">
                  <h4>{notif.title}</h4>
                  <p>{notif.content}</p>
                  <span className="notif-date">{new Date(notif.date_published).toLocaleDateString()}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
