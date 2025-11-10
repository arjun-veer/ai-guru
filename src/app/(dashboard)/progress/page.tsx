'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TrendingUp, Target, Clock, Award } from 'lucide-react';

export default function ProgressPage() {
  const [progressData, setProgressData] = useState({
    overallProgress: 45,
    timeSpent: 127, // hours
    chaptersCompleted: 12,
    totalChapters: 42,
    subjects: [
      { name: 'Mathematics', progress: 60, chapters: 8, total: 15, color: 'blue' },
      { name: 'Science', progress: 40, chapters: 4, total: 12, color: 'green' },
      { name: 'Social Science', progress: 30, chapters: 0, total: 10, color: 'purple' },
      { name: 'English', progress: 50, chapters: 0, total: 5, color: 'orange' },
    ],
    weeklyActivity: [
      { day: 'Mon', hours: 2.5 },
      { day: 'Tue', hours: 3.0 },
      { day: 'Wed', hours: 1.5 },
      { day: 'Thu', hours: 4.0 },
      { day: 'Fri', hours: 2.0 },
      { day: 'Sat', hours: 5.0 },
      { day: 'Sun', hours: 3.5 },
    ],
    recentActivity: [
      {
        subject: 'Mathematics',
        chapter: 'Real Numbers',
        progress: 100,
        date: '2024-01-15',
        type: 'completed',
      },
      {
        subject: 'Science',
        chapter: 'Chemical Reactions',
        progress: 75,
        date: '2024-01-14',
        type: 'in-progress',
      },
      {
        subject: 'Mathematics',
        chapter: 'Polynomials',
        progress: 60,
        date: '2024-01-13',
        type: 'in-progress',
      },
    ],
  });

  const maxHours = Math.max(...progressData.weeklyActivity.map((d) => d.hours));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Your Progress</h1>
        <p className="text-gray-600 mt-1">Track your learning journey and achievements</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Overall Progress</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {progressData.overallProgress}%
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-blue-600" />
            </div>
            <Progress value={progressData.overallProgress} className="mt-4" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Time Spent</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{progressData.timeSpent}h</p>
              </div>
              <Clock className="h-8 w-8 text-green-600" />
            </div>
            <p className="text-xs text-gray-500 mt-4">Across all subjects</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Chapters</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {progressData.chaptersCompleted}/{progressData.totalChapters}
                </p>
              </div>
              <Target className="h-8 w-8 text-purple-600" />
            </div>
            <p className="text-xs text-gray-500 mt-4">Completed chapters</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Achievements</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">8</p>
              </div>
              <Award className="h-8 w-8 text-orange-600" />
            </div>
            <p className="text-xs text-gray-500 mt-4">Badges earned</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="subjects" className="space-y-4">
        <TabsList>
          <TabsTrigger value="subjects">By Subject</TabsTrigger>
          <TabsTrigger value="activity">Weekly Activity</TabsTrigger>
          <TabsTrigger value="recent">Recent Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="subjects" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Subject-wise Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {progressData.subjects.map((subject) => (
                  <div key={subject.name}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-900">{subject.name}</span>
                      <span className="text-sm text-gray-600">
                        {subject.chapters}/{subject.total} chapters • {subject.progress}%
                      </span>
                    </div>
                    <Progress value={subject.progress} className="h-3" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Weekly Study Time</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between gap-2 h-64">
                {progressData.weeklyActivity.map((day) => (
                  <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full bg-gray-100 rounded-t-lg relative" style={{ height: '100%' }}>
                      <div
                        className="absolute bottom-0 w-full bg-blue-500 rounded-t-lg transition-all"
                        style={{ height: `${(day.hours / maxHours) * 100}%` }}
                      />
                    </div>
                    <div className="text-center">
                      <div className="text-xs font-medium text-gray-600">{day.day}</div>
                      <div className="text-xs text-gray-500">{day.hours}h</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recent" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {progressData.recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{activity.chapter}</h4>
                      <p className="text-sm text-gray-600">{activity.subject}</p>
                      <p className="text-xs text-gray-500 mt-1">{activity.date}</p>
                    </div>
                    <div className="text-right ml-4">
                      <div className="flex items-center gap-2">
                        <Progress value={activity.progress} className="w-24 h-2" />
                        <span className="text-sm font-medium text-gray-900">
                          {activity.progress}%
                        </span>
                      </div>
                      <span
                        className={`text-xs px-2 py-1 rounded-full inline-block mt-2 ${
                          activity.type === 'completed'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-orange-100 text-orange-700'
                        }`}
                      >
                        {activity.type === 'completed' ? 'Completed' : 'In Progress'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
