'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle, RefreshCw } from 'lucide-react';

interface QuizToolProps {
  chapterId: string;
}

export default function QuizTool({ chapterId }: QuizToolProps) {
  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);

  // Mock quiz data (will be AI-generated when configured)
  const quiz = {
    questions: [
      {
        question: 'What is Euclid\'s Division Lemma?',
        options: [
          'a = bq + r, where 0 ≤ r < b',
          'a = bq - r, where 0 ≤ r < b',
          'a = bq + r, where 0 ≤ r ≤ b',
          'a = bq, where r = 0',
        ],
        correctAnswer: 0,
        explanation: 'Euclid\'s Division Lemma states that for any positive integers a and b, there exist unique integers q and r such that a = bq + r, where 0 ≤ r < b.',
      },
      {
        question: 'Which of the following is an irrational number?',
        options: ['√4', '√9', '√2', '√16'],
        correctAnswer: 2,
        explanation: '√2 is an irrational number because it cannot be expressed as a ratio of two integers.',
      },
      {
        question: 'What is the HCF of 24 and 36?',
        options: ['6', '12', '18', '24'],
        correctAnswer: 1,
        explanation: 'The HCF (Highest Common Factor) of 24 and 36 is 12, as it is the largest number that divides both.',
      },
    ],
  };

  const handleStart = () => {
    setStarted(true);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnswers([]);
  };

  const handleAnswer = (answerIndex: number) => {
    if (showResult) return;
    setSelectedAnswer(answerIndex);
  };

  const handleNext = () => {
    if (selectedAnswer === null) return;

    const isCorrect = selectedAnswer === quiz.questions[currentQuestion].correctAnswer;
    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);

    if (isCorrect) {
      setScore(score + 1);
    }

    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      setShowResult(true);
    }
  };

  if (!started) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">📝</div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Chapter Quiz</h3>
        <p className="text-gray-600 mb-4">
          Test your knowledge with {quiz.questions.length} multiple-choice questions
        </p>
        <div className="space-y-2 text-sm text-gray-500 mb-6">
          <p>• {quiz.questions.length} questions</p>
          <p>• Instant feedback</p>
          <p>• Explanations included</p>
        </div>
        <Button onClick={handleStart} size="lg">
          Start Quiz
        </Button>
      </div>
    );
  }

  if (showResult) {
    const percentage = Math.round((score / quiz.questions.length) * 100);

    return (
      <div className="text-center py-8">
        <div className="text-6xl mb-4">
          {percentage >= 70 ? '🎉' : percentage >= 50 ? '😊' : '📚'}
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Quiz Completed!</h3>
        <p className="text-gray-600 mb-6">
          You scored {score} out of {quiz.questions.length}
        </p>
        <div className="max-w-xs mx-auto mb-6">
          <Progress value={percentage} className="h-3" />
          <p className="text-sm text-gray-600 mt-2">{percentage}%</p>
        </div>
        <div className="space-y-2 mb-6">
          {percentage >= 70 && (
            <p className="text-green-600 font-medium">Excellent work! 🎯</p>
          )}
          {percentage >= 50 && percentage < 70 && (
            <p className="text-orange-600 font-medium">Good effort! Keep practicing.</p>
          )}
          {percentage < 50 && (
            <p className="text-red-600 font-medium">Keep studying! You'll improve.</p>
          )}
        </div>
        <div className="flex gap-3 justify-center">
          <Button onClick={handleStart} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Retake Quiz
          </Button>
          <Button onClick={() => setStarted(false)}>Close</Button>
        </div>
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / quiz.questions.length) * 100;

  return (
    <div className="space-y-6">
      {/* Progress */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">
            Question {currentQuestion + 1} of {quiz.questions.length}
          </span>
          <span className="text-sm font-medium text-gray-900">Score: {score}</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Question */}
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{question.question}</h3>
          <div className="space-y-3">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = index === question.correctAnswer;
              const showCorrectAnswer = selectedAnswer !== null;

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={selectedAnswer !== null}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    showCorrectAnswer && isCorrect
                      ? 'border-green-500 bg-green-50'
                      : showCorrectAnswer && isSelected && !isCorrect
                      ? 'border-red-500 bg-red-50'
                      : isSelected
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm">{option}</span>
                    {showCorrectAnswer && isCorrect && (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    )}
                    {showCorrectAnswer && isSelected && !isCorrect && (
                      <XCircle className="h-5 w-5 text-red-600" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {selectedAnswer !== null && (
            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm font-medium text-blue-900 mb-1">Explanation:</p>
              <p className="text-sm text-blue-800">{question.explanation}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Next Button */}
      <Button onClick={handleNext} disabled={selectedAnswer === null} className="w-full">
        {currentQuestion < quiz.questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
      </Button>
    </div>
  );
}
