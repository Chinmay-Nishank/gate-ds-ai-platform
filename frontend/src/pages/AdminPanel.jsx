import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { fetchApi } from '../api';
import './Dashboard.css'; // Reuse CSS

const AdminPanel = () => {
  const { user } = useContext(AuthContext);
  const [notifTitle, setNotifTitle] = useState('');
  const [notifContent, setNotifContent] = useState('');
  const [msg, setMsg] = useState('');

  if (!user?.is_admin) {
    return <div className="text-center mt-4 text-danger">Access Denied. Admins only.</div>;
  }

  const handleNotificationSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetchApi('/admin/notifications', {
        method: 'POST',
        body: JSON.stringify({ title: notifTitle, content: notifContent })
      });
      setMsg('Notification published successfully!');
      setNotifTitle('');
      setNotifContent('');
    } catch (err) {
      setMsg('Failed to publish notification: ' + err.message);
    }
  };

  return (
    <div className="dashboard-container">
      <h1 className="gradient-text">Admin Panel</h1>
      
      <div className="dashboard-grid">
        <div className="glass-card">
          <h3 className="mb-4">Publish Notification</h3>
          {msg && <div className="text-success mb-4">{msg}</div>}
          <form onSubmit={handleNotificationSubmit}>
            <div className="input-group">
              <label className="input-label">Title</label>
              <input 
                type="text" 
                className="input-field" 
                value={notifTitle} 
                onChange={(e) => setNotifTitle(e.target.value)} 
                required 
              />
            </div>
            <div className="input-group">
              <label className="input-label">Content</label>
              <textarea 
                className="input-field" 
                style={{minHeight: '100px', resize: 'vertical'}}
                value={notifContent} 
                onChange={(e) => setNotifContent(e.target.value)} 
                required 
              />
            </div>
            <button type="submit" className="btn btn-primary">Publish</button>
          </form>
        </div>

        <div className="glass-card">
          <h3 className="mb-4">Add Daily Test (Coming Soon)</h3>
          <p className="text-secondary">Bulk import test questions via CSV or JSON.</p>
          <button className="btn btn-secondary mt-4" disabled>Coming Soon</button>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
