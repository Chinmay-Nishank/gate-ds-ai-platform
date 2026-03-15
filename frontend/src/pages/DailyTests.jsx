import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchApi } from '../api';
import './Quiz.css';
import { Clock, HelpCircle, Calendar } from 'lucide-react';

const DailyTests = () => {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTests = async () => {
      try {
        const data = await fetchApi('/tests?type=daily');
        setTests(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadTests();
  }, []);

  if (loading) return <div className="text-center mt-4">Loading tests...</div>;

  return (
    <div className="tests-container">
      <div className="section-header">
        <h1 className="gradient-text">Daily Mock Tests</h1>
        <p>Practice regularly with hand-crafted questions for GATE DS & AI.</p>
      </div>

      <div className="tests-grid">
        {tests.length === 0 ? (
          <p className="text-center col-span-full">No daily tests available yet.</p>
        ) : (
          tests.map(test => (
            <div key={test.id} className="test-card glass-card">
              <h3>{test.title}</h3>
              {test.description && <p className="test-desc">{test.description}</p>}
              
              <div className="test-meta">
                <span className="meta-item"><Calendar size={16}/> {new Date(test.date_published).toLocaleDateString()}</span>
                {test.subject_filter && <span className="meta-item"><HelpCircle size={16}/> {test.subject_filter}</span>}
              </div>
              
              <Link to={`/quiz/${test.id}`} className="btn btn-primary" style={{marginTop: '1.5rem', width: '100%'}}>
                Start Test
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DailyTests;
