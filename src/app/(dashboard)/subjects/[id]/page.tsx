'use client';

import { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Node,
  Edge,
  useNodesState,
  useEdgesState,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { ArrowLeft, List, GitBranch, PlayCircle, CheckCircle, Lock } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function SubjectDetailPage() {
  const params = useParams();
  const [activeView, setActiveView] = useState<'tree' | 'list'>('tree');

  // Mock subject data
  const subject = {
    _id: params.id,
    name: 'Mathematics',
    icon: '🔢',
    color: 'from-blue-500 to-blue-600',
    grade: 10,
    totalChapters: 5,
    completedChapters: 2,
    chapters: [
      {
        chapterId: 'math-10-ch1',
        title: 'Real Numbers',
        sequence: 1,
        dependencies: [],
        completed: true,
        masteryLevel: 85,
        timeSpent: 120,
      },
      {
        chapterId: 'math-10-ch2',
        title: 'Polynomials',
        sequence: 2,
        dependencies: ['math-10-ch1'],
        completed: true,
        masteryLevel: 75,
        timeSpent: 90,
      },
      {
        chapterId: 'math-10-ch3',
        title: 'Linear Equations',
        sequence: 3,
        dependencies: ['math-10-ch2'],
        completed: false,
        masteryLevel: 0,
        timeSpent: 0,
      },
      {
        chapterId: 'math-10-ch4',
        title: 'Quadratic Equations',
        sequence: 4,
        dependencies: ['math-10-ch2'],
        completed: false,
        masteryLevel: 0,
        timeSpent: 0,
      },
      {
        chapterId: 'math-10-ch5',
        title: 'Arithmetic Progressions',
        sequence: 5,
        dependencies: ['math-10-ch1'],
        completed: false,
        masteryLevel: 0,
        timeSpent: 0,
      },
    ],
  };

  // Create nodes for React Flow
  const initialNodes: Node[] = subject.chapters.map((chapter, index) => ({
    id: chapter.chapterId,
    data: {
      label: (
        <div className="p-4 text-center min-w-[180px]">
          <div className="text-2xl mb-2">
            {chapter.completed ? '✅' : chapter.masteryLevel > 0 ? '🔄' : '🔒'}
          </div>
          <div className="font-semibold text-sm">{chapter.title}</div>
          {chapter.completed && (
            <div className="text-xs text-green-600 mt-1">Completed {chapter.masteryLevel}%</div>
          )}
        </div>
      ),
    },
    position: {
      x: (index % 3) * 250,
      y: Math.floor(index / 3) * 150,
    },
    style: {
      background: chapter.completed
        ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
        : chapter.masteryLevel > 0
        ? 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
        : 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)',
      color: 'white',
      border: 'none',
      borderRadius: '12px',
      padding: '0',
      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
    },
  }));

  // Create edges for dependencies
  const initialEdges: Edge[] = [];
  subject.chapters.forEach((chapter) => {
    chapter.dependencies.forEach((depId) => {
      initialEdges.push({
        id: `${depId}-${chapter.chapterId}`,
        source: depId,
        target: chapter.chapterId,
        animated: true,
        style: { stroke: '#9ca3af', strokeWidth: 2 },
      });
    });
  });

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const isChapterUnlocked = (chapter: typeof subject.chapters[0]) => {
    if (chapter.dependencies.length === 0) return true;
    return chapter.dependencies.every((depId) => {
      const dep = subject.chapters.find((ch) => ch.chapterId === depId);
      return dep?.completed;
    });
  };

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Link href="/subjects">
        <Button variant="ghost" size="sm">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Subjects
        </Button>
      </Link>

      {/* Subject Header */}
      <div className="flex items-start gap-6">
        <div className={`text-6xl p-6 rounded-2xl bg-gradient-to-br ${subject.color} text-white shadow-xl`}>
          {subject.icon}
        </div>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900">{subject.name}</h1>
          <p className="text-gray-600 mt-1">Grade {subject.grade} • NCERT Curriculum</p>
          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Overall Progress</span>
              <span className="font-semibold text-gray-900">
                {subject.completedChapters}/{subject.totalChapters} chapters
              </span>
            </div>
            <Progress
              value={(subject.completedChapters / subject.totalChapters) * 100}
              className="h-3"
            />
          </div>
        </div>
      </div>

      {/* View Toggle */}
      <div className="flex gap-2">
        <Button
          variant={activeView === 'tree' ? 'default' : 'outline'}
          onClick={() => setActiveView('tree')}
        >
          <GitBranch className="h-4 w-4 mr-2" />
          Chapter Tree
        </Button>
        <Button variant={activeView === 'list' ? 'default' : 'outline'} onClick={() => setActiveView('list')}>
          <List className="h-4 w-4 mr-2" />
          Chapter List
        </Button>
      </div>

      {/* Tree View */}
      {activeView === 'tree' && (
        <Card>
          <CardHeader>
            <CardTitle>Chapter Dependency Tree</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[500px] bg-gray-50 rounded-lg">
              <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                fitView
              >
                <Background />
                <Controls />
                <MiniMap />
              </ReactFlow>
            </div>
            <div className="mt-4 flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-green-500"></div>
                <span>Completed</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-orange-500"></div>
                <span>In Progress</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-gray-500"></div>
                <span>Locked</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* List View */}
      {activeView === 'list' && (
        <div className="space-y-4">
          {subject.chapters.map((chapter) => {
            const unlocked = isChapterUnlocked(chapter);

            return (
              <Card
                key={chapter.chapterId}
                className={`${unlocked ? 'hover:shadow-lg transition-shadow' : 'opacity-60'}`}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    {/* Status Icon */}
                    <div className="text-3xl">
                      {chapter.completed ? (
                        <CheckCircle className="text-green-500 h-12 w-12" />
                      ) : unlocked ? (
                        <PlayCircle className="text-blue-500 h-12 w-12" />
                      ) : (
                        <Lock className="text-gray-400 h-12 w-12" />
                      )}
                    </div>

                    {/* Chapter Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="text-lg font-semibold text-gray-900">
                          Chapter {chapter.sequence}: {chapter.title}
                        </h3>
                        {chapter.completed && (
                          <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                            Completed
                          </span>
                        )}
                      </div>

                      {chapter.dependencies.length > 0 && (
                        <p className="text-sm text-gray-600 mt-1">
                          Prerequisites:{' '}
                          {chapter.dependencies
                            .map((depId) => {
                              const dep = subject.chapters.find((ch) => ch.chapterId === depId);
                              return dep?.title;
                            })
                            .join(', ')}
                        </p>
                      )}

                      {chapter.completed && (
                        <div className="mt-3 space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Mastery Level</span>
                            <span className="font-medium">{chapter.masteryLevel}%</span>
                          </div>
                          <Progress value={chapter.masteryLevel} className="h-2" />
                          <p className="text-xs text-gray-500">Time spent: {chapter.timeSpent} minutes</p>
                        </div>
                      )}
                    </div>

                    {/* Action Button */}
                    {unlocked && (
                      <Link href={`/subjects/${subject._id}/${chapter.chapterId}`}>
                        <Button>{chapter.completed ? 'Review' : 'Start Learning'}</Button>
                      </Link>
                    )}
                    {!unlocked && (
                      <Button disabled variant="outline">
                        Locked
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
