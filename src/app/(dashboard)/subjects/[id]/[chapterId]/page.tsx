'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, MessageSquare, Video, Mic, CreditCard, FileText, BookOpen, Bot } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

// Import tool components (we'll create these)
import ChatTool from '@/components/learning-tools/ChatTool';
import QuizTool from '@/components/learning-tools/QuizTool';
import FlashcardTool from '@/components/learning-tools/FlashcardTool';
import SummaryTool from '@/components/learning-tools/SummaryTool';
import EnhancedPDFViewer from '@/components/learning-tools/EnhancedPDFViewer';

export default function ChapterLearningPage() {
  const params = useParams();
  const [pdfProgress, setPdfProgress] = useState(45);

  // Mock data
  const chapter = {
    chapterId: params.chapterId,
    title: 'Real Numbers',
    subjectName: 'Mathematics',
    subjectId: params.id,
    pdfUrl: '/sample.pdf', // Placeholder
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href={`/subjects/${params.id}`}>
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            </Link>
            <div>
              <h1 className="text-xl font-bold text-gray-900">{chapter.title}</h1>
              <p className="text-sm text-gray-600">{chapter.subjectName}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Reading Progress</p>
            <p className="text-lg font-semibold text-gray-900">{pdfProgress}%</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - PDF Viewer */}
        <div className="w-3/5 bg-gray-50 p-4 overflow-auto border-r border-gray-200">
          <EnhancedPDFViewer 
            pdfUrl={chapter.pdfUrl}
            chapterId={chapter.chapterId as string}
          />
        </div>

        {/* Right Panel - Learning Tools */}
        <div className="w-2/5 bg-white overflow-auto">
          <Tabs defaultValue="chat" className="h-full flex flex-col">
            <TabsList className="w-full grid grid-cols-4 h-auto p-2 gap-1">
              <TabsTrigger value="chat" className="flex flex-col gap-1 py-2">
                <MessageSquare className="h-4 w-4" />
                <span className="text-xs">Chat</span>
              </TabsTrigger>
              <TabsTrigger value="video" className="flex flex-col gap-1 py-2">
                <Video className="h-4 w-4" />
                <span className="text-xs">Video</span>
              </TabsTrigger>
              <TabsTrigger value="audio" className="flex flex-col gap-1 py-2">
                <Mic className="h-4 w-4" />
                <span className="text-xs">Audio</span>
              </TabsTrigger>
              <TabsTrigger value="flashcards" className="flex flex-col gap-1 py-2">
                <CreditCard className="h-4 w-4" />
                <span className="text-xs">Cards</span>
              </TabsTrigger>
            </TabsList>
            <TabsList className="w-full grid grid-cols-3 h-auto p-2 gap-1">
              <TabsTrigger value="quiz" className="flex flex-col gap-1 py-2">
                <FileText className="h-4 w-4" />
                <span className="text-xs">Quiz</span>
              </TabsTrigger>
              <TabsTrigger value="summary" className="flex flex-col gap-1 py-2">
                <BookOpen className="h-4 w-4" />
                <span className="text-xs">Summary</span>
              </TabsTrigger>
              <TabsTrigger value="aiguru" className="flex flex-col gap-1 py-2">
                <Bot className="h-4 w-4" />
                <span className="text-xs">AI Guru</span>
              </TabsTrigger>
            </TabsList>

            <div className="flex-1 overflow-auto p-4">
              <TabsContent value="chat" className="mt-0 h-full">
                <ChatTool chapterId={chapter.chapterId as string} />
              </TabsContent>

              <TabsContent value="video" className="mt-0">
                <div className="text-center py-12">
                  <Video className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Video Explanation</h3>
                  <p className="text-gray-600 mb-4">
                    AI-generated video explanation of this chapter
                  </p>
                  <Button>Generate Video</Button>
                </div>
              </TabsContent>

              <TabsContent value="audio" className="mt-0">
                <div className="text-center py-12">
                  <Mic className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Audio Podcast</h3>
                  <p className="text-gray-600 mb-4">
                    Two-person conversational podcast about this chapter
                  </p>
                  <Button>Generate Podcast</Button>
                </div>
              </TabsContent>

              <TabsContent value="flashcards" className="mt-0 h-full">
                <FlashcardTool chapterId={chapter.chapterId as string} />
              </TabsContent>

              <TabsContent value="quiz" className="mt-0 h-full">
                <QuizTool chapterId={chapter.chapterId as string} />
              </TabsContent>

              <TabsContent value="summary" className="mt-0">
                <SummaryTool chapterId={chapter.chapterId as string} />
              </TabsContent>

              <TabsContent value="aiguru" className="mt-0">
                <div className="text-center py-12">
                  <Bot className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">AI Guru Voice Chat</h3>
                  <p className="text-gray-600 mb-4">
                    Have a voice conversation with your AI tutor
                  </p>
                  <Button>Start Voice Chat</Button>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
