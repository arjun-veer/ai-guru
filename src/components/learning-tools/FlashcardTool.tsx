'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ChevronLeft, ChevronRight, RotateCw, CheckCircle, XCircle } from 'lucide-react';

interface FlashcardToolProps {
  chapterId: string;
}

export default function FlashcardTool({ chapterId }: FlashcardToolProps) {
  const [currentCard, setCurrentCard] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [mastered, setMastered] = useState<number[]>([]);
  const [needsReview, setNeedsReview] = useState<number[]>([]);

  // Mock flashcard data (will be AI-generated when configured)
  const flashcards = [
    {
      front: 'What is Euclid\'s Division Lemma?',
      back: 'For any positive integers a and b, there exist unique integers q and r satisfying a = bq + r, where 0 ≤ r < b',
      hint: 'Think about dividing integers',
    },
    {
      front: 'Define an irrational number',
      back: 'A number that cannot be expressed as a ratio of two integers and has non-terminating, non-repeating decimal expansion',
      hint: 'Cannot be written as a fraction',
    },
    {
      front: 'What is the Fundamental Theorem of Arithmetic?',
      back: 'Every composite number can be expressed as a product of primes, and this factorization is unique, apart from the order in which the prime factors occur',
      hint: 'Related to prime factorization',
    },
    {
      front: 'What is HCF?',
      back: 'Highest Common Factor - the largest positive integer that divides each of the given integers without a remainder',
      hint: 'Greatest common divisor',
    },
    {
      front: 'What is LCM?',
      back: 'Least Common Multiple - the smallest positive integer that is divisible by each of the given integers',
      hint: 'Smallest common multiple',
    },
  ];

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = () => {
    if (currentCard < flashcards.length - 1) {
      setCurrentCard(currentCard + 1);
      setIsFlipped(false);
    }
  };

  const handlePrevious = () => {
    if (currentCard > 0) {
      setCurrentCard(currentCard - 1);
      setIsFlipped(false);
    }
  };

  const handleMastered = () => {
    if (!mastered.includes(currentCard)) {
      setMastered([...mastered, currentCard]);
      // Remove from needs review if it's there
      setNeedsReview(needsReview.filter((i) => i !== currentCard));
    }
    if (currentCard < flashcards.length - 1) {
      handleNext();
    }
  };

  const handleNeedsReview = () => {
    if (!needsReview.includes(currentCard)) {
      setNeedsReview([...needsReview, currentCard]);
      // Remove from mastered if it's there
      setMastered(mastered.filter((i) => i !== currentCard));
    }
    if (currentCard < flashcards.length - 1) {
      handleNext();
    }
  };

  const progress = ((currentCard + 1) / flashcards.length) * 100;
  const masteryProgress = (mastered.length / flashcards.length) * 100;

  return (
    <div className="space-y-6">
      {/* Progress Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center p-3 bg-blue-50 rounded-lg">
          <div className="text-2xl font-bold text-blue-600">{currentCard + 1}</div>
          <div className="text-xs text-gray-600">Current</div>
        </div>
        <div className="text-center p-3 bg-green-50 rounded-lg">
          <div className="text-2xl font-bold text-green-600">{mastered.length}</div>
          <div className="text-xs text-gray-600">Mastered</div>
        </div>
        <div className="text-center p-3 bg-orange-50 rounded-lg">
          <div className="text-2xl font-bold text-orange-600">{needsReview.length}</div>
          <div className="text-xs text-gray-600">Review</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">
            Card {currentCard + 1} of {flashcards.length}
          </span>
          <span className="text-sm font-medium text-gray-900">
            {Math.round(masteryProgress)}% Mastered
          </span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Flashcard */}
      <div className="relative perspective-1000">
        <Card
          className={`cursor-pointer transition-transform duration-500 ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
          onClick={handleFlip}
          style={{ minHeight: '300px' }}
        >
          <CardContent className="p-8 flex flex-col items-center justify-center h-full">
            {!isFlipped ? (
              <div className="text-center w-full">
                <div className="text-sm font-medium text-gray-500 mb-4">Question</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {flashcards[currentCard].front}
                </h3>
                <div className="text-xs text-gray-400 mb-4">Click to reveal answer</div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    💡 Hint: {flashcards[currentCard].hint}
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center w-full">
                <div className="text-sm font-medium text-green-600 mb-4">Answer</div>
                <p className="text-lg text-gray-900 leading-relaxed">
                  {flashcards[currentCard].back}
                </p>
                <div className="text-xs text-gray-400 mt-6">Click to see question again</div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Flip Indicator */}
        <div className="absolute bottom-4 right-4 text-gray-400">
          <RotateCw className="h-5 w-5" />
        </div>
      </div>

      {/* Mastery Buttons (shown only when flipped) */}
      {isFlipped && (
        <div className="grid grid-cols-2 gap-3">
          <Button
            onClick={handleNeedsReview}
            variant="outline"
            className="border-orange-300 text-orange-600 hover:bg-orange-50"
          >
            <XCircle className="h-4 w-4 mr-2" />
            Need Review
          </Button>
          <Button
            onClick={handleMastered}
            variant="outline"
            className="border-green-300 text-green-600 hover:bg-green-50"
          >
            <CheckCircle className="h-4 w-4 mr-2" />
            Mastered
          </Button>
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          onClick={handlePrevious}
          disabled={currentCard === 0}
          variant="outline"
          size="sm"
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Previous
        </Button>
        <Button onClick={handleFlip} variant="ghost" size="sm">
          <RotateCw className="h-4 w-4 mr-2" />
          Flip Card
        </Button>
        <Button
          onClick={handleNext}
          disabled={currentCard === flashcards.length - 1}
          variant="outline"
          size="sm"
        >
          Next
          <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </div>

      {/* Review Summary */}
      {needsReview.length > 0 && (
        <div className="p-4 bg-orange-50 rounded-lg">
          <p className="text-sm font-medium text-orange-900 mb-2">
            📚 Cards to Review: {needsReview.length}
          </p>
          <p className="text-xs text-orange-700">
            Keep practicing these concepts for better retention!
          </p>
        </div>
      )}
    </div>
  );
}
