'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { BookOpen, Clock, CheckCircle, TrendingUp, Flame, Target } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  // Mock data - will be replaced with real data from API
  const stats = [
    { label: 'Time Spent', value: '12h 30m', icon: Clock, color: 'text-blue-600' },
    { label: 'Chapters Completed', value: '8/45', icon: CheckCircle, color: 'text-green-600' },
    { label: 'Quiz Average', value: '85%', icon: Target, color: 'text-purple-600' },
    { label: 'Current Streak', value: '7 days', icon: Flame, color: 'text-orange-600' },
  ];

  const recentSubjects = [
    {
      id: '1',
      name: 'Mathematics',
      icon: '🔢',
      color: 'from-blue-500 to-blue-600',
      progress: 65,
      lastChapter: 'Quadratic Equations',
      timeSpent: '3h 45m',
    },
    {
      id: '2',
      name: 'Science',
      icon: '🔬',
      color: 'from-green-500 to-green-600',
      progress: 45,
      lastChapter: 'Acids, Bases and Salts',
      timeSpent: '2h 30m',
    },
    {
      id: '3',
      name: 'Social Science',
      icon: '🌍',
      color: 'from-orange-500 to-orange-600',
      progress: 30,
      lastChapter: 'Nationalism in India',
      timeSpent: '1h 50m',
    },
    {
      id: '4',
      name: 'English',
      icon: '📚',
      color: 'from-purple-500 to-purple-600',
      progress: 55,
      lastChapter: 'A Letter to God',
      timeSpent: '2h 15m',
    },
  ];

  const recommendations = [
    {
      subject: 'Mathematics',
      chapter: 'Arithmetic Progressions',
      reason: 'Based on your progress in Real Numbers',
    },
    {
      subject: 'Science',
      chapter: 'Metals and Non-metals',
      reason: 'Next in your learning path',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome back! 👋</h1>
          <p className="text-gray-600 mt-1">Let's continue your learning journey</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">Today's Date</p>
          <p className="text-lg font-semibold text-gray-900">
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-full bg-gray-100 ${stat.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Continue Learning */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Continue Learning
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentSubjects.map((subject) => (
              <Link key={subject.id} href={`/subjects/${subject.id}`}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className={`text-4xl p-3 rounded-xl bg-gradient-to-br ${subject.color} text-white`}>
                        {subject.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg text-gray-900">{subject.name}</h3>
                        <p className="text-sm text-gray-600 mt-1">Last: {subject.lastChapter}</p>
                        <div className="mt-3 space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Progress</span>
                            <span className="font-medium text-gray-900">{subject.progress}%</span>
                          </div>
                          <Progress value={subject.progress} className="h-2" />
                          <p className="text-xs text-gray-500">Time spent: {subject.timeSpent}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Recommended for You
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recommendations.map((rec, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg"
              >
                <div>
                  <h4 className="font-semibold text-gray-900">
                    {rec.subject} - {rec.chapter}
                  </h4>
                  <p className="text-sm text-gray-600 mt-1">{rec.reason}</p>
                </div>
                <Button>Start Learning</Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link href="/subjects">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <div className="text-4xl mb-3">📚</div>
              <h3 className="font-semibold text-gray-900">Browse Subjects</h3>
              <p className="text-sm text-gray-600 mt-1">Explore all available subjects</p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/progress">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <div className="text-4xl mb-3">📊</div>
              <h3 className="font-semibold text-gray-900">View Progress</h3>
              <p className="text-sm text-gray-600 mt-1">Track your learning analytics</p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/achievements">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <div className="text-4xl mb-3">🏆</div>
              <h3 className="font-semibold text-gray-900">Achievements</h3>
              <p className="text-sm text-gray-600 mt-1">View your badges and streaks</p>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
