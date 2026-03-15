import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchApi } from '../api';
import { AuthContext } from '../context/AuthContext';
import './Quiz.css';
import { CheckCircle, XCircle } from 'lucide-react';

const QuizView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  
  const [test, setTest] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState({}); // { question_id: 'selected_option' }
  const [loading, setLoading] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const loadQuiz = async () => {
      try {
        const testData = await fetchApi(`/tests/${id}`);
        const qsData = await fetchApi(`/tests/${id}/questions`);
        setTest(testData);
        setQuestions(qsData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadQuiz();
  }, [id]);

  const handleOptionSelect = (qId, option) => {
    if (isSubmitted) return;
    setAnswers(prev => ({ ...prev, [qId]: option }));
  };

  const handleSubmit = async () => {
    if (!user) {
      alert("Please login to submit the test and save your score.");
      navigate('/login');
      return;
    }

    let currentScore = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correct_answer) {
        currentScore += 1;
      }
    });

    setScore(currentScore);
    setIsSubmitted(true);

    try {
      await fetchApi(`/tests/${id}/attempt`, {
        method: 'POST',
        body: JSON.stringify({
          test_id: parseInt(id),
          score: currentScore,
          total_questions: questions.length
        })
      });
    } catch (err) {
      console.error("Failed to save attempt", err);
    }
  };

  if (loading) return <div className="text-center mt-4">Loading quiz...</div>;
  if (!test || questions.length === 0) return <div className="text-center mt-4 text-danger">Quiz not found or has no questions.</div>;

  const currentQ = questions[currentQIndex];
  const options = JSON.parse(currentQ.options);

  return (
    <div className="quiz-container">
      <div className="quiz-header glass-card">
        <h2>{test.title}</h2>
        <div className="quiz-progress">
          Question {currentQIndex + 1} of {questions.length}
        </div>
      </div>

      <div className="quiz-body glass-card">
        <h3 className="question-text">{currentQ.text}</h3>
        
        <div className="options-list">
          {options.map((opt, idx) => {
            const isSelected = answers[currentQ.id] === opt;
            let optionClass = "option-item ";
            if (isSelected) optionClass += "selected ";
            
            if (isSubmitted) {
              if (opt === currentQ.correct_answer) optionClass += "correct ";
              else if (isSelected && opt !== currentQ.correct_answer) optionClass += "incorrect ";
            }

            return (
              <button 
                key={idx} 
                className={optionClass}
                onClick={() => handleOptionSelect(currentQ.id, opt)}
                disabled={isSubmitted}
              >
                <div className="option-inner">
                  {opt}
                  {isSubmitted && opt === currentQ.correct_answer && <CheckCircle size={20} className="status-icon text-success" />}
                  {isSubmitted && isSelected && opt !== currentQ.correct_answer && <XCircle size={20} className="status-icon text-danger" />}
                </div>
              </button>
            )
          })}
        </div>

        {isSubmitted && (
          <div className="explanation-box mt-4">
            <h4>Explanation</h4>
            <p>{currentQ.explanation}</p>
          </div>
        )}
      </div>

      <div className="quiz-footer">
        <button 
          className="btn btn-secondary" 
          onClick={() => setCurrentQIndex(prev => Math.max(0, prev - 1))}
          disabled={currentQIndex === 0}
        >
          Previous
        </button>
        
        <div className="quiz-actions flex gap-4">
          {!isSubmitted && (
            <button className="btn btn-secondary" style={{borderColor: 'var(--success-color)', color: 'var(--success-color)'}} onClick={handleSubmit}>
              Submit Test
            </button>
          )}
          {isSubmitted && currentQIndex === questions.length - 1 && (
            <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>
              Go to Dashboard
            </button>
          )}
        </div>

        <button 
          className="btn btn-primary" 
          onClick={() => setCurrentQIndex(prev => Math.min(questions.length - 1, prev + 1))}
          disabled={currentQIndex === questions.length - 1}
        >
          Next
        </button>
      </div>

      {isSubmitted && (
        <div className="quiz-result glass-card text-center mt-4">
          <h2 className="gradient-text">Test Completed!</h2>
          <p style={{fontSize: '1.2rem', marginTop: '0.5rem'}}>You scored {score} out of {questions.length}</p>
        </div>
      )}
    </div>
  );
};

export default QuizView;
