import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Syllabus from './pages/Syllabus';
import SubjectDetails from './pages/SubjectDetails';
import DailyTests from './pages/DailyTests';
import QuizView from './pages/QuizView';
import Dashboard from './pages/Dashboard';
import AdminPanel from './pages/AdminPanel';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-container">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/syllabus" element={<Syllabus />} />
              <Route path="/syllabus/:id" element={<SubjectDetails />} />
              <Route path="/tests" element={<DailyTests />} />
              <Route path="/quiz/:id" element={<QuizView />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/admin" element={<AdminPanel />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
