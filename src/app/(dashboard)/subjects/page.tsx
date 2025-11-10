'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function SubjectsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data - will be replaced with real API data
  const subjects = [
    {
      _id: '1',
      name: 'Mathematics',
      grade: 10,
      icon: '🔢',
      color: 'from-blue-500 to-blue-600',
      totalChapters: 15,
      completedChapters: 8,
      progress: 53,
      description: 'Numbers, Algebra, Geometry, Trigonometry, and more',
    },
    {
      _id: '2',
      name: 'Science',
      grade: 10,
      icon: '🔬',
      color: 'from-green-500 to-green-600',
      totalChapters: 16,
      completedChapters: 6,
      progress: 37,
      description: 'Chemistry, Physics, Biology concepts',
    },
    {
      _id: '3',
      name: 'Social Science',
      grade: 10,
      icon: '🌍',
      color: 'from-orange-500 to-orange-600',
      totalChapters: 20,
      completedChapters: 4,
      progress: 20,
      description: 'History, Geography, Political Science, Economics',
    },
    {
      _id: '4',
      name: 'English',
      grade: 10,
      icon: '📚',
      color: 'from-purple-500 to-purple-600',
      totalChapters: 12,
      completedChapters: 7,
      progress: 58,
      description: 'Literature, Grammar, Writing Skills',
    },
    {
      _id: '5',
      name: 'Hindi',
      grade: 10,
      icon: '📖',
      color: 'from-pink-500 to-pink-600',
      totalChapters: 14,
      completedChapters: 3,
      progress: 21,
      description: 'व्याकरण, साहित्य, लेखन कौशल',
    },
  ];

  const filteredSubjects = subjects.filter((subject) =>
    subject.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">My Subjects</h1>
        <p className="text-gray-600 mt-1">Explore your NCERT curriculum subjects</p>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
        <Input
          type="text"
          placeholder="Search subjects..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Overall Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Overall Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Total Chapters</span>
              <span className="font-semibold text-gray-900">
                {subjects.reduce((acc, s) => acc + s.completedChapters, 0)} /{' '}
                {subjects.reduce((acc, s) => acc + s.totalChapters, 0)}
              </span>
            </div>
            <Progress
              value={
                (subjects.reduce((acc, s) => acc + s.completedChapters, 0) /
                  subjects.reduce((acc, s) => acc + s.totalChapters, 0)) *
                100
              }
              className="h-3"
            />
          </div>
        </CardContent>
      </Card>

      {/* Subjects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSubjects.map((subject) => (
          <Link key={subject._id} href={`/subjects/${subject._id}`}>
            <Card className="h-full hover:shadow-xl transition-all duration-300 cursor-pointer group">
              <CardContent className="p-6">
                {/* Subject Icon & Name */}
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`text-5xl p-4 rounded-2xl bg-gradient-to-br ${subject.color} text-white shadow-lg`}
                  >
                    {subject.icon}
                  </div>
                  <div className="flex items-center gap-1 text-sm font-medium text-gray-500">
                    Grade {subject.grade}
                  </div>
                </div>

                {/* Subject Info */}
                <div className="space-y-3">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {subject.name}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">{subject.description}</p>
                  </div>

                  {/* Progress */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-semibold text-gray-900">
                        {subject.completedChapters}/{subject.totalChapters} chapters
                      </span>
                    </div>
                    <Progress value={subject.progress} className="h-2" />
                    <p className="text-xs text-gray-500">{subject.progress}% complete</p>
                  </div>

                  {/* Action Button */}
                  <Button className="w-full group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600">
                    Continue Learning
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Empty State */}
      {filteredSubjects.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No subjects found</h3>
          <p className="text-gray-600">Try adjusting your search query</p>
        </div>
      )}
    </div>
  );
}
