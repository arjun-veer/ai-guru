'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Trophy, Star, Target, Zap, Award, Lock } from 'lucide-react';

export default function AchievementsPage() {
  const [achievements] = useState({
    earned: [
      {
        id: 1,
        title: 'First Steps',
        description: 'Complete your first chapter',
        icon: '🎯',
        earnedDate: '2024-01-10',
        rarity: 'common',
      },
      {
        id: 2,
        title: 'Math Whiz',
        description: 'Score 100% in 5 math quizzes',
        icon: '🧮',
        earnedDate: '2024-01-12',
        rarity: 'rare',
      },
      {
        id: 3,
        title: 'Week Warrior',
        description: 'Study for 7 consecutive days',
        icon: '🔥',
        earnedDate: '2024-01-14',
        rarity: 'epic',
      },
      {
        id: 4,
        title: 'Quick Learner',
        description: 'Complete 10 chapters in one month',
        icon: '⚡',
        earnedDate: '2024-01-15',
        rarity: 'rare',
      },
    ],
    locked: [
      {
        id: 5,
        title: 'Master Scholar',
        description: 'Complete all chapters in one subject',
        icon: '🎓',
        progress: 60,
        total: 100,
        rarity: 'legendary',
      },
      {
        id: 6,
        title: 'Flashcard Pro',
        description: 'Master 100 flashcards',
        icon: '🃏',
        progress: 45,
        total: 100,
        rarity: 'epic',
      },
      {
        id: 7,
        title: 'Night Owl',
        description: 'Study for 50 hours total',
        icon: '🦉',
        progress: 127,
        total: 50,
        rarity: 'rare',
      },
      {
        id: 8,
        title: 'Perfect Score',
        description: 'Score 100% in 10 quizzes',
        icon: '💯',
        progress: 3,
        total: 10,
        rarity: 'epic',
      },
      {
        id: 9,
        title: 'Knowledge Seeker',
        description: 'Read 50 chapter summaries',
        icon: '📚',
        progress: 12,
        total: 50,
        rarity: 'common',
      },
      {
        id: 10,
        title: 'AI Guru',
        description: 'Have 100 conversations with AI',
        icon: '🤖',
        progress: 28,
        total: 100,
        rarity: 'rare',
      },
    ],
    stats: {
      totalEarned: 4,
      totalAvailable: 10,
      points: 850,
      rank: 'Bronze Scholar',
    },
  });

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common':
        return 'bg-gray-100 text-gray-700';
      case 'rare':
        return 'bg-blue-100 text-blue-700';
      case 'epic':
        return 'bg-purple-100 text-purple-700';
      case 'legendary':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Achievements</h1>
        <p className="text-gray-600 mt-1">Track your accomplishments and unlock badges</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <Trophy className="h-8 w-8 mb-2" />
            <p className="text-sm opacity-90">Total Badges</p>
            <p className="text-3xl font-bold mt-1">
              {achievements.stats.totalEarned}/{achievements.stats.totalAvailable}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardContent className="p-6">
            <Star className="h-8 w-8 mb-2" />
            <p className="text-sm opacity-90">Achievement Points</p>
            <p className="text-3xl font-bold mt-1">{achievements.stats.points}</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <CardContent className="p-6">
            <Award className="h-8 w-8 mb-2" />
            <p className="text-sm opacity-90">Current Rank</p>
            <p className="text-xl font-bold mt-2">{achievements.stats.rank}</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardContent className="p-6">
            <Zap className="h-8 w-8 mb-2" />
            <p className="text-sm opacity-90">Completion</p>
            <p className="text-3xl font-bold mt-1">
              {Math.round((achievements.stats.totalEarned / achievements.stats.totalAvailable) * 100)}
              %
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Earned Achievements */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Earned Achievements</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.earned.map((achievement) => (
            <Card key={achievement.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="text-4xl">{achievement.icon}</div>
                  <Badge className={getRarityColor(achievement.rarity)}>
                    {achievement.rarity}
                  </Badge>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{achievement.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{achievement.description}</p>
                <p className="text-xs text-gray-500">Earned on {achievement.earnedDate}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Locked Achievements */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Locked Achievements</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.locked.map((achievement) => (
            <Card key={achievement.id} className="opacity-75 hover:opacity-100 transition-opacity">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="text-4xl grayscale">{achievement.icon}</div>
                  <div className="flex gap-2">
                    <Badge className={getRarityColor(achievement.rarity)}>
                      {achievement.rarity}
                    </Badge>
                    <Lock className="h-4 w-4 text-gray-400" />
                  </div>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{achievement.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{achievement.description}</p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-medium text-gray-900">
                      {achievement.progress}/{achievement.total}
                    </span>
                  </div>
                  <Progress
                    value={(achievement.progress / achievement.total) * 100}
                    className="h-2"
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
