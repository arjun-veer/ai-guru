'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, BookOpen, FileCheck, TrendingUp } from 'lucide-react';

export default function AdminDashboardPage() {
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const token = sessionStorage.getItem('admin-token');
      const response = await fetch('/api/admin/analytics', {
        headers: {
          'x-admin-token': token || '',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setAnalytics(data);
      }
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-600">Loading analytics...</div>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="text-center text-red-600">Failed to load analytics</div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-1">Platform overview and statistics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Users</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">
                  {analytics.users.total}
                </p>
                <p className="text-xs text-green-600 mt-2">
                  {analytics.users.active} active (7 days)
                </p>
              </div>
              <Users className="h-10 w-10 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Subjects</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">
                  {analytics.content.subjects}
                </p>
                <p className="text-xs text-gray-600 mt-2">
                  {analytics.content.chapters} chapters
                </p>
              </div>
              <BookOpen className="h-10 w-10 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">PDFs Uploaded</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">
                  {analytics.content.chaptersWithPdf}
                </p>
                <p className="text-xs text-gray-600 mt-2">
                  of {analytics.content.chapters} chapters
                </p>
              </div>
              <FileCheck className="h-10 w-10 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completion Rate</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">
                  {analytics.progress.completionRate.toFixed(1)}%
                </p>
                <p className="text-xs text-gray-600 mt-2">
                  {analytics.progress.completed} completed
                </p>
              </div>
              <TrendingUp className="h-10 w-10 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* User Signups Chart */}
      <Card>
        <CardHeader>
          <CardTitle>User Signups (Last 30 Days)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-end justify-between gap-2">
            {analytics.users.signupsByDay.map((day: any) => {
              const maxCount = Math.max(...analytics.users.signupsByDay.map((d: any) => d.count));
              const height = (day.count / maxCount) * 100;
              
              return (
                <div key={day._id} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full bg-blue-500 rounded-t-lg"
                    style={{ height: `${height}%` }}
                  />
                  <div className="text-xs text-gray-600 text-center">
                    <div>{new Date(day._id).getDate()}</div>
                    <div className="font-medium">{day.count}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Top Users */}
      <Card>
        <CardHeader>
          <CardTitle>Top 10 Active Users</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {analytics.topUsers.map((user: any, index: number) => (
              <div
                key={user._id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="text-lg font-bold text-gray-400">#{index + 1}</div>
                  <div>
                    <div className="font-medium text-gray-900">{user._id}</div>
                    <div className="text-sm text-gray-600">
                      {user.chaptersCompleted} chapters completed
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">
                    {Math.round(user.totalTimeSpent / 60)}h
                  </div>
                  <div className="text-xs text-gray-600">Total time</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
