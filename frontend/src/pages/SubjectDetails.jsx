import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchApi } from '../api';
import { Star } from 'lucide-react';
import './Syllabus.css';

const SubjectDetails = () => {
  const { id } = useParams();
  const [subject, setSubject] = useState(null);
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const subData = await fetchApi(`/syllabus/subjects/${id}`);
        const topicsData = await fetchApi(`/syllabus/subjects/${id}/topics`);
        setSubject(subData);
        setTopics(topicsData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id]);

  if (loading) return <div className="text-center mt-4">Loading topics...</div>;
  if (!subject) return <div className="text-center mt-4 text-danger">Subject not found</div>;

  return (
    <div className="syllabus-container">
      <Link to="/syllabus" className="back-link">&larr; Back to Syllabus</Link>
      
      <div className="section-header" style={{textAlign: 'left', marginTop: '1rem'}}>
        <h1 className="gradient-text">{subject.name}</h1>
        <p>{subject.description}</p>
      </div>

      <div className="topics-list">
        {topics.length === 0 ? (
          <p className="text-secondary">No topics added yet.</p>
        ) : (
          topics.map(topic => (
            <div key={topic.id} className="topic-item glass-card">
              <div className="topic-header">
                <h3>{topic.name}</h3>
                {topic.is_important && <span className="important-badge"><Star size={14}/> Important</span>}
              </div>
              <p className="topic-desc">{topic.description}</p>
              {topic.resources_url && (
                <a href={topic.resources_url} target="_blank" rel="noopener noreferrer" className="resource-link">
                  Recommended Resource
                </a>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SubjectDetails;
