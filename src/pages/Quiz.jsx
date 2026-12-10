import React, { useEffect, useState } from 'react';
import BigButton from '../components/BigButton';
import ReadAloud from '../components/ReadAloud';
import Icon from '../components/Icon';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function Quiz({
  activeTopicId,
  onSelectTopic,
  quizScores,
  onSaveQuizScore,
  onNavigate,
  lessons,
  lessonMap,
  quizzes,
  lang,
  t,
}) {
  const qp = t.quizPage;
  const topicId = quizzes[activeTopicId] ? activeTopicId : lessons[0].id;
  const quiz = quizzes[topicId];
  const lesson = lessonMap[topicId];

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setCurrentIdx(0);
    setAnswers({});
    setFinished(false);
  }, [topicId]);

  const currentQuestion = quiz.questions[currentIdx];
  const selectedOption = answers[currentQuestion.id];
  const hasAnsweredCurrent = selectedOption !== undefined;
  const isCorrect = selectedOption === currentQuestion.correctIndex;

  const calculateScore = (ansMap) =>
    quiz.questions.reduce(
      (sum, q) => (ansMap[q.id] === q.correctIndex ? sum + 1 : sum),
      0
    );

  const handleSelectOption = (optionIndex) => {
    if (hasAnsweredCurrent) return;
    setAnswers({ ...answers, [currentQuestion.id]: optionIndex });
  };

  const handleNext = () => {
    if (currentIdx < quiz.questions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      const score = calculateScore(answers);
      onSaveQuizScore(topicId, score, quiz.questions.length);
      setFinished(true);
    }
  };

  const handleRetake = () => {
    setCurrentIdx(0);
    setAnswers({});
    setFinished(false);
  };

  const questionSpeech = `${qp.questionWord} ${currentIdx + 1}: ${currentQuestion.question} ${currentQuestion.options
    .map((opt, idx) => `${OPTION_LETTERS[idx]}: ${opt}`)
    .join('. ')}`;

  const finalScore = calculateScore(answers);

  return (
    <div className="page-stack">
      <div className="topic-tabs" role="tablist" aria-label={t.nav.quiz}>
        {lessons.map((item) => {
          const active = item.id === topicId;
          const saved = quizScores[item.id];
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`topic-tab ${active ? 'is-active' : ''}`}
              onClick={() => onSelectTopic(item.id)}
            >
              <span className="topic-tab__code mono">{item.code}</span>
              <Icon name={item.iconName} size={16} />
              <span>{item.shortTitle}</span>
              {saved && (
                <span className="topic-tab__score mono">
                  {saved.score}/{saved.total}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <section className="page-header-card">
        <div className="page-header-card__meta mono">
          <span>
            {qp.quizPrefix} {lesson.code}
          </span>
          <span>
            {quizScores[topicId]
              ? `${qp.savedScore} ${quizScores[topicId].score}/${quizScores[topicId].total}`
              : `${quiz.questions.length} ${qp.questionsUntimed}`}
          </span>
        </div>
        <h1 className="page-title">{quiz.title}</h1>
        <p className="page-lead">{qp.lead}</p>
      </section>

      {!finished ? (
        <>
          <ReadAloud
            text={questionSpeech}
            title={`${qp.listenQuestion} ${currentIdx + 1}`}
            lang={lang}
            t={t}
          />

          <section className="quiz-card" aria-live="polite">
            <div className="quiz-card__progress mono">
              {qp.questionWord} {String(currentIdx + 1).padStart(2, '0')} {qp.ofWord}{' '}
              {String(quiz.questions.length).padStart(2, '0')}
            </div>
            <h2 className="quiz-question">{currentQuestion.question}</h2>

            <div className="quiz-options">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isRightOption = idx === currentQuestion.correctIndex;

                let stateClass = '';
                if (hasAnsweredCurrent) {
                  if (isRightOption) stateClass = 'is-correct';
                  else if (isSelected) stateClass = 'is-wrong';
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    className={`quiz-option-btn ${stateClass}`}
                    onClick={() => handleSelectOption(idx)}
                    disabled={hasAnsweredCurrent}
                  >
                    <span className="quiz-option-keycap mono">{OPTION_LETTERS[idx]}</span>
                    <span className="quiz-option-text">{opt}</span>
                    {hasAnsweredCurrent && isRightOption && (
                      <span className="quiz-option-tag mono">{qp.correctTag}</span>
                    )}
                    {hasAnsweredCurrent && isSelected && !isRightOption && (
                      <span className="quiz-option-tag mono">{qp.selectedTag}</span>
                    )}
                  </button>
                );
              })}
            </div>

            {hasAnsweredCurrent && (
              <div
                className={`quiz-feedback ${
                  isCorrect ? 'quiz-feedback--good' : 'quiz-feedback--explain'
                }`}
                role="status"
              >
                <div className="quiz-feedback__title">
                  {isCorrect ? qp.correctTitle : qp.explanationTitle}
                </div>
                <p className="quiz-feedback__body">{currentQuestion.explanation}</p>

                <div className="quiz-next-wrap">
                  <BigButton variant="primary" icon="arrow-right" onClick={handleNext}>
                    {currentIdx < quiz.questions.length - 1
                      ? qp.nextQuestion
                      : qp.finishSave}
                  </BigButton>
                </div>
              </div>
            )}
          </section>
        </>
      ) : (
        <section className="quiz-summary-card" aria-live="polite">
          <div className="quiz-summary-score mono">
            {finalScore}/{quiz.questions.length}
          </div>
          <h2 className="page-title">{qp.completedTitle}</h2>
          <p className="page-lead">
            {finalScore === quiz.questions.length ? qp.perfectSummary : qp.normalSummary}
          </p>

          <div className="quiz-summary-actions">
            <BigButton variant="primary" icon="award" onClick={() => onNavigate('progress')}>
              {qp.viewProgress}
            </BigButton>
            <BigButton variant="outline" icon="rotate-ccw" onClick={handleRetake}>
              {qp.retakeQuiz}
            </BigButton>
            <BigButton
              variant="outline"
              icon="smartphone"
              onClick={() => onNavigate('simulator', topicId)}
            >
              {qp.openSimulator}
            </BigButton>
          </div>
        </section>
      )}
    </div>
  );
}
