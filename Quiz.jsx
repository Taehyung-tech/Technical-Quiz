import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const questions = [
  {
    q: "In Java, which keyword is used to prevent a class from being inherited?",
    options: ["const", "abstract", "final", "static"],
    answer: "final",
  },
  {
    q: "Which of the following is NOT a primitive data type in Java?",
    options: ["int", "double", "String", "boolean"],
    answer: "String",
  },
  {
    q: "What is the default value of a boolean variable in Java?",
    options: ["true", "false", "null", "0"],
    answer: "false",
  },
    {
    q: "In C, what is the size of the char data type?",
    options: ["1 byte", "2 bytes", "4 bytes", "Depends on compiler"],
    answer: "1 byte",
  },
  {
    q: "Which of the following is used to allocate memory dynamically in C?",
    options: ["malloc()", "calloc()", "realloc()", "All of the above"],
    answer: "All of the above",
  },
  {
    q: "Which of the following is true about constructors in C++?",
    options: ["They can return values", "They must be declared virtual", "They have the same name as the class", "They can be called like normal functions"],
    answer: "They have the same name as the class",
  },
];

function Quiz() {
  const navigate = useNavigate();
  const participant = JSON.parse(localStorage.getItem("participant"));

  const [current, setCurrent] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [selectedAnswers, setSelectedAnswers] = useState({});

  const scoreRef = useRef(0);
  const timerRef = useRef(null);

  /* ================= TIMER ================= */
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          submitQuiz();
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, []);

  /* ================= OPTION SELECT ================= */
  const handleSelect = (option) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [current]: option,
    });
  };

  /* ================= NEXT ================= */
  const handleNext = () => {
    if (selectedAnswers[current] === questions[current].answer) {
      scoreRef.current += 1;
    }

    if (current < questions.length - 1) {
      setCurrent(current + 1);
    }
  };

  /* ================= PREVIOUS ================= */
  const handlePrev = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

  /* ================= SUBMIT ================= */
  const submitQuiz = async () => {
    clearInterval(timerRef.current);

    try {
      await fetch("http://localhost:5175/api/quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          participantId: participant.id,
          score: scoreRef.current,
          totalTime: 60 - timeLeft,
        }),
      });

      localStorage.removeItem("participant");
      navigate("/Thankyou");
    } catch (err) {
      console.error(err);
      alert("Failed to save quiz results");
    }
  };

  return (
    <div style={styles.container}>
      {/* ================= LEFT ================= */}
      <div style={styles.left}>
        <div style={styles.timer}>⏳ Time Left: {timeLeft}s</div>

        <h4>
          Question {current + 1} of {questions.length}
        </h4>

        <h2>{questions[current].q}</h2>

        {/* OPTIONS – 4 LINES */}
        <div style={styles.options}>
          {questions[current].options.map(
            (opt, index) =>
              opt && (
                <label key={index} style={styles.option}>
                  <input
                    type="radio"
                    name="option"
                    checked={selectedAnswers[current] === opt}
                    onChange={() => handleSelect(opt)}
                    style={styles.radio}
                  />
                  <span style={styles.optionText}>{opt}</span>
                </label>
              )
          )}
        </div>

        {/* NAV */}
        <div style={styles.navButtons}>
          <button
            style={styles.navBtn}
            onClick={handlePrev}
            disabled={current === 0}
          >
            ⬅ Previous
          </button>

          <button
            style={styles.navBtn}
            onClick={handleNext}
            disabled={current === questions.length - 1}
          >
            Next ➡
          </button>
        </div>
      </div>

      {/* ================= RIGHT ================= */}
      <div style={styles.right}>
        <h3>Questions</h3>

        <div style={styles.qGrid}>
          {questions.map((_, index) => (
            <button
              key={index}
              style={{
                ...styles.qBtn,
                background:
                  index === current
                    ? "#4f46e5"
                    : selectedAnswers[index]
                    ? "#22c55e"
                    : "#e5e7eb",
                color:
                  index === current || selectedAnswers[index]
                    ? "#fff"
                    : "#000",
              }}
              onClick={() => setCurrent(index)}
            >
              {index + 1}
            </button>
          ))}
        </div>

        <button style={styles.submitBtn} onClick={submitQuiz}>
          Submit Test
        </button>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */
const styles = {
  container: {
    display: "flex",
    height: "100vh",
    background: "#f9fafb",
    fontFamily: "Arial, sans-serif",
  },
  left: {
    width: "70%",
    padding: "30px",
  },
  right: {
    width: "30%",
    padding: "20px",
    borderLeft: "2px solid #e5e7eb",
    background: "#fff",
  },
  timer: {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#dc2626",
  },
  options: {
    display: "flex",
    flexDirection: "column", // ✅ 4 lines
    gap: "15px",
    marginTop: "20px",
  },
  option: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    border: "1px solid #d1d5db",
    padding: "12px",
    borderRadius: "10px",
    cursor: "pointer",
    background: "#fff",
  },
  radio: {
    width: "13px",
    height: "13px",
    accentColor: "#4f46e5", // ✅ circular radio
  },
  optionText: {
    fontSize: "16px",
  },
  navButtons: {
    marginTop: "30px",
    display: "flex",
    justifyContent: "space-between",
  },
  navBtn: {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    background: "#4f46e5",
    color: "#fff",
    cursor: "pointer",
  },
  qGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(5, 1fr)",
    gap: "10px",
    marginBottom: "30px",
  },
  qBtn: {
    padding: "10px",
    borderRadius: "30% 30% 30% 30%",
    border: "none",
    cursor: "pointer",
  },
  submitBtn: {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: "#16a34a",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default Quiz;
