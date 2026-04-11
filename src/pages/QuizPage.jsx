import { useState } from "react";
import { QUIZ_CONFIG } from "../config/quiz";
import logo from "../img/logo.webp";
import qCommon from "../img/Q_common.webp";
import barKr from "../img/bar_kr.webp";
import bgOld from "../img/bg_old.webp";
import btnMain from "../img/btn_main.webp";
import btnSub from "../img/btn_sub.webp";

function QuizPage({ onPass, onFail, onBack }) {
  const questions = QUIZ_CONFIG.questions;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;

  const handleSelect = (choiceId) => {
    if (answered) return;
    setSelectedId(choiceId);
  };

  const handleConfirm = () => {
    if (!selectedId) return;

    const isCorrect = selectedId === currentQuestion.correctId;
    const newScore = isCorrect ? score + 1 : score;
    setScore(newScore);
    setAnswered(true);

    setTimeout(() => {
      if (!isCorrect) {
        // 1問でも不正解 → 即NGページへ
        onFail();
      } else if (isLastQuestion) {
        // 全問正解 → 動画ページへ
        onPass();
      } else {
        setCurrentIndex(currentIndex + 1);
        setSelectedId(null);
        setAnswered(false);
      }
    }, 800);
  };

  const getChoiceClass = (choiceId) => {
    if (!answered) {
      return selectedId === choiceId ? "qz-choice selected" : "qz-choice";
    }
    if (choiceId === currentQuestion.correctId) return "qz-choice correct";
    if (choiceId === selectedId) return "qz-choice incorrect";
    return "qz-choice";
  };

  const bgStyle = {
    backgroundImage: `url(${bgOld})`,
    backgroundRepeat: "repeat",
    backgroundSize: "auto",
  };

  return (
    <div className="qz-page" style={bgStyle}>

      {/* ヘッダー：ロゴ */}
      <header className="lp-header">
        <img src={logo} alt="キングダム乱" className="lp-logo" />
      </header>

      {/* KV */}
      <div className="qz-kv">
        <img src={qCommon} alt="" className="lp-full-img" />
        <img src={barKr} alt="" className="lp-full-img" />
      </div>

      <div className="qz-container">
        {/* 進捗 */}
        <div className="qz-progress-wrap">
          <div className="qz-progress-label">
            {currentIndex + 1} / {questions.length}問
          </div>
          <div className="qz-progress-bar">
            <div
              className="qz-progress-fill"
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* 問題カード */}
        <div className="qz-card">
          <p className="qz-question-num">第{currentIndex + 1}問</p>
          <h2 className="qz-question-text">{currentQuestion.question}</h2>

          {/* 2択ボタン */}
          <div className="qz-choices">
            {currentQuestion.choices.map((choice) => (
              <button
                key={choice.id}
                className={getChoiceClass(choice.id)}
                onClick={() => handleSelect(choice.id)}
                disabled={answered}
              >
                {choice.text}
              </button>
            ))}
          </div>

          {/* 回答するボタン */}
          <div className="qz-btn-wrap">
            <button
              className="qz-btn"
              onClick={handleConfirm}
              disabled={!selectedId || answered}
            >
              <img src={btnMain} alt="" className="qz-btn-img" />
              <span className="qz-btn-text">
                {answered ? (isLastQuestion ? "結果を見る..." : "次の問題へ...") : "回答する"}
              </span>
            </button>
          </div>
        </div>

        {/* トップに戻るボタン */}
        <div className="qz-btn-wrap">
          <button className="qz-btn" onClick={onBack}>
            <img src={btnSub} alt="" className="qz-btn-img" />
            <span className="qz-btn-text">トップに戻る</span>
          </button>
        </div>

        {/* 著作権 */}
        <p className="qz-copyright">©原泰久／集英社・キングダム製作委員会　©でらゲー</p>
      </div>
    </div>
  );
}

export default QuizPage;
