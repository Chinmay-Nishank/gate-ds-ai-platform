import { Link } from 'react-router-dom';
import { BookOpen, Target, Activity, Award } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <h1 className="hero-title">
          Master <span className="gradient-text">GATE DS & AI</span><br />
          with Precision
        </h1>
        <p className="hero-subtitle">
          The ultimate platform for Data Science & Artificial Intelligence preparation. 
          Practice daily tests, track your progress, and conquer the syllabus.
        </p>
        <div className="hero-buttons">
          <Link to="/syllabus" className="btn btn-primary btn-lg">Explore Syllabus</Link>
          <Link to="/register" className="btn btn-secondary btn-lg">Start Free Trial</Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section glass-card">
        <div className="stat-box">
          <BookOpen size={36} className="stat-icon" />
          <h3 className="stat-number">9+</h3>
          <p className="stat-label">Core Subjects</p>
        </div>
        <div className="stat-box">
          <Target size={36} className="stat-icon" />
          <h3 className="stat-number">500+</h3>
          <p className="stat-label">Practice Questions</p>
        </div>
        <div className="stat-box">
          <Activity size={36} className="stat-icon" />
          <h3 className="stat-number">Daily</h3>
          <p className="stat-label">Mock Tests</p>
        </div>
        <div className="stat-box">
          <Award size={36} className="stat-icon" />
          <h3 className="stat-number">10k+</h3>
          <p className="stat-label">Active Users</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
