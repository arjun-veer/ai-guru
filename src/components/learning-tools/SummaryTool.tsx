'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Download, Sparkles, FileText, BookOpen } from 'lucide-react';

interface SummaryToolProps {
  chapterId: string;
}

export default function SummaryTool({ chapterId }: SummaryToolProps) {
  const [generating, setGenerating] = useState(false);

  // Mock summary data (will be AI-generated when configured)
  const summary = {
    title: 'Real Numbers',
    keyPoints: [
      'Euclid\'s Division Lemma: For any positive integers a and b, there exist unique integers q and r satisfying a = bq + r, where 0 ≤ r < b',
      'The Fundamental Theorem of Arithmetic states that every composite number can be expressed as a product of primes uniquely',
      'Irrational numbers cannot be expressed as p/q where p and q are integers and q ≠ 0',
      'The decimal expansion of rational numbers is either terminating or non-terminating repeating',
      'HCF × LCM = Product of two numbers',
    ],
    concepts: [
      {
        title: 'Prime Factorization',
        description: 'Every composite number can be expressed as a product of prime numbers. This factorization is unique except for the order of factors.',
      },
      {
        title: 'Irrational Numbers',
        description: 'Numbers that cannot be written in the form p/q. Examples include √2, √3, π, and e. They have non-terminating, non-repeating decimal expansions.',
      },
      {
        title: 'Euclid\'s Division Algorithm',
        description: 'Used to find the HCF of two positive integers. Based on Euclid\'s Division Lemma, it involves repeated division until the remainder becomes zero.',
      },
    ],
    formulas: [
      'Euclid\'s Division Lemma: a = bq + r, where 0 ≤ r < b',
      'HCF × LCM = Product of two numbers',
      'For any prime p and integer a, if p divides a², then p divides a',
    ],
    examples: [
      {
        question: 'Find the HCF of 56 and 96 using Euclid\'s algorithm',
        solution: '96 = 56 × 1 + 40\n56 = 40 × 1 + 16\n40 = 16 × 2 + 8\n16 = 8 × 2 + 0\nTherefore, HCF(56, 96) = 8',
      },
      {
        question: 'Show that √2 is irrational',
        solution: 'Proof by contradiction: Assume √2 is rational, so √2 = p/q where p and q are coprime. Then 2 = p²/q², so p² = 2q². This means p² is even, so p is even. Let p = 2m. Then 4m² = 2q², so q² = 2m². Thus q is also even, contradicting that p and q are coprime.',
      },
    ],
  };

  const handleDownload = () => {
    // TODO: Implement PDF download
    alert('PDF download will be implemented with server-side generation');
  };

  const handleRegenerate = async () => {
    setGenerating(true);
    // TODO: Call AI API to regenerate summary
    setTimeout(() => {
      setGenerating(false);
    }, 2000);
  };

  return (
    <div className="space-y-6 max-h-[calc(100vh-250px)] overflow-y-auto pr-2">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{summary.title}</h2>
          <p className="text-sm text-gray-600 mt-1">AI-Generated Chapter Summary</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={handleRegenerate} disabled={generating} variant="outline" size="sm">
            <Sparkles className="h-4 w-4 mr-2" />
            {generating ? 'Generating...' : 'Regenerate'}
          </Button>
          <Button onClick={handleDownload} variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Download PDF
          </Button>
        </div>
      </div>

      {/* Key Points */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">Key Points</h3>
          </div>
          <ul className="space-y-3">
            {summary.keyPoints.map((point, index) => (
              <li key={index} className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">
                  {index + 1}
                </span>
                <span className="text-gray-700 leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Main Concepts */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="h-5 w-5 text-purple-600" />
            <h3 className="text-lg font-semibold text-gray-900">Main Concepts</h3>
          </div>
          <div className="space-y-4">
            {summary.concepts.map((concept, index) => (
              <div key={index} className="border-l-4 border-purple-200 pl-4">
                <h4 className="font-semibold text-gray-900 mb-2">{concept.title}</h4>
                <p className="text-gray-700 leading-relaxed">{concept.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Important Formulas */}
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">📐 Important Formulas</h3>
          <div className="space-y-3">
            {summary.formulas.map((formula, index) => (
              <div key={index} className="p-3 bg-gray-50 rounded-lg font-mono text-sm">
                {formula}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Solved Examples */}
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">💡 Solved Examples</h3>
          <div className="space-y-6">
            {summary.examples.map((example, index) => (
              <div key={index} className="space-y-3">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="font-medium text-blue-900 mb-2">Question {index + 1}:</p>
                  <p className="text-blue-800">{example.question}</p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="font-medium text-green-900 mb-2">Solution:</p>
                  <pre className="text-green-800 whitespace-pre-wrap font-sans">
                    {example.solution}
                  </pre>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Tips */}
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">💪 Study Tips</h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex gap-2">
              <span>✓</span>
              <span>Practice solving problems using Euclid's Division Algorithm daily</span>
            </li>
            <li className="flex gap-2">
              <span>✓</span>
              <span>Memorize the proofs for √2, √3, and √5 being irrational</span>
            </li>
            <li className="flex gap-2">
              <span>✓</span>
              <span>Create flashcards for key theorems and formulas</span>
            </li>
            <li className="flex gap-2">
              <span>✓</span>
              <span>Solve NCERT exemplar problems for better understanding</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
