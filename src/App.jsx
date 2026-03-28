import { useState } from "react";
import "./App.css";

const questions = [
  {
    q: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Mode Language", "Home Tool Markup Language"],
    answer: 0,
  },
  {
    q: "Which language is used for styling web pages?",
    options: ["Python", "Java", "CSS", "C++"],
    answer: 2,
  },
  {
    q: "What does CPU stand for?",
    options: ["Central Process Unit", "Computer Personal Unit", "Central Processing Unit", "Core Processing Unit"],
    answer: 2,
  },
  {
    q: "Which of these is a JavaScript framework?",
    options: ["Django", "Laravel", "React", "Flask"],
    answer: 2,
  },
  {
    q: "What does SQL stand for?",
    options: ["Structured Query Language", "Simple Question Logic", "System Query Loop", "Standard Queue List"],
    answer: 0,
  },
  {
    q: "Which data structure works on LIFO principle?",
    options: ["Queue", "Stack", "Array", "Linked List"],
    answer: 1,
  },
  {
    q: "What is the binary value of 10 (decimal)?",
    options: ["1010", "1100", "0110", "1001"],
    answer: 0,
  },
  {
    q: "Which company developed Python?",
    options: ["Google", "Microsoft", "Guido van Rossum", "Apple"],
    answer: 2,
  },
  {
    q: "What does API stand for?",
    options: ["Application Programming Interface", "Applied Program Index", "Automated Process Input", "App Protocol Integration"],
    answer: 0,
  },
  {
    q: "Which of these is NOT a programming language?",
    options: ["Swift", "Kotlin", "Figma", "Rust"],
    answer: 2,
  },
];

const LETTERS = ["A", "B", "C", "D"];

export default function App() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answered, setAnswered] = useState(false);

  const question = questions[current];
  const progress = ((current) / questions.length) * 100;

  const handleSelect = (idx) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    if (idx === question.answer) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (current + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setAnswered(false);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
    setAnswered(false);
  };

  const getResultMsg = () => {
    if (score === questions.length) return "Perfect score! You're a genius! 🌟";
    if (score >= 7) return "Great job! Almost there! 💪";
    if (score >= 5) return "Not bad! Keep practicing! 📚";
    return "Keep going, you'll get better! 🌱";
  };

  const getBtnClass = (idx) => {
    if (!answered) return "option-btn";
    if (idx === question.answer) return "option-btn correct";
    if (idx === selected && idx !== question.answer) return "option-btn wrong";
    return "option-btn dimmed";
  };

  return (
    <div className="wrapper">
      {/* bg blobs */}
      <div className="blob blob1" />
      <div className="blob blob2" />
      <div className="blob blob3" />

      <div className="card">
        {!finished ? (
          <>
            <div className="top-row">
              <span className="quiz-label">✦ Tech Quiz</span>
              <span className="score-pill">Score: {score}/{questions.length}</span>
            </div>

            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <p className="progress-text">Question {current + 1} of {questions.length}</p>

            <div className="question-box">
              <p className="question-text">{question.q}</p>
            </div>

            <div className="options-grid">
              {question.options.map((opt, idx) => (
                <button
                  key={idx}
                  className={getBtnClass(idx)}
                  onClick={() => handleSelect(idx)}
                >
                  <span className="opt-letter">{LETTERS[idx]}</span>
                  <span className="opt-text">{opt}</span>
                </button>
              ))}
            </div>

            {answered && (
              <div className="feedback">
                {selected === question.answer
                  ? "✅ Correct! Well done!"
                  : `❌ Wrong! Answer: ${question.options[question.answer]}`}
              </div>
            )}

            <button
              className={`next-btn ${!answered ? "disabled" : ""}`}
              onClick={handleNext}
              disabled={!answered}
            >
              {current + 1 === questions.length ? "See Results →" : "Next Question →"}
            </button>
          </>
        ) : (
          <div className="result-screen">
            <div className="result-emoji">
              {score === questions.length ? "🏆" : score >= 7 ? "🌟" : score >= 5 ? "👍" : "📚"}
            </div>
            <h2 className="result-title">Quiz Complete!</h2>
            <p className="result-msg">{getResultMsg()}</p>
            <div className="result-score-box">
              <span className="result-score">{score}</span>
              <span className="result-total">/ {questions.length}</span>
            </div>
            <div className="result-bar-track">
              <div
                className="result-bar-fill"
                style={{ width: `${(score / questions.length) * 100}%` }}
              />
            </div>
            <p className="result-pct">{Math.round((score / questions.length) * 100)}% correct</p>
            <button className="restart-btn" onClick={handleRestart}>
              Try Again 🔄
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
