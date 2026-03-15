import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchApi } from '../api';
import './Syllabus.css';

const Syllabus = () => {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSubjects = async () => {
      try {
        const data = await fetchApi('/syllabus/subjects');
        setSubjects(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadSubjects();
  }, []);

  if (loading) return <div className="text-center mt-4">Loading syllabus...</div>;

  return (
    <div className="syllabus-container">
      <div className="section-header">
        <h1 className="gradient-text">GATE DS & AI Syllabus</h1>
        <p>Explore the complete subject-wise breakdown of topics.</p>
      </div>

      <div className="subjects-grid">
        {subjects.map(sub => (
          <Link to={`/syllabus/${sub.id}`} key={sub.id} className="subject-card glass-card">
            <h3>{sub.name}</h3>
            <p>{sub.description}</p>
            <div className="read-more">View Topics &rarr;</div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Syllabus;
