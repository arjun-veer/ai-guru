'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import {
  MessageSquare,
  Lightbulb,
  FileQuestion,
  BookMarked,
  Sparkles,
  Copy,
  Volume2,
  Share2,
} from 'lucide-react';

interface PDFViewerProps {
  chapterId: string;
  pdfUrl?: string;
  onTextSelect?: (text: string) => void;
}

export default function EnhancedPDFViewer({ chapterId, pdfUrl, onTextSelect }: PDFViewerProps) {
  const [selectedText, setSelectedText] = useState('');
  const [showContextMenu, setShowContextMenu] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });
  const [annotations, setAnnotations] = useState<any[]>([]);
  const [highlights, setHighlights] = useState<any[]>([]);
  const viewerRef = useRef<HTMLDivElement>(null);

  // Handle text selection
  const handleTextSelection = () => {
    const selection = window.getSelection();
    const text = selection?.toString().trim();

    if (text && text.length > 0) {
      setSelectedText(text);

      // Get selection position
      const range = selection?.getRangeAt(0);
      const rect = range?.getBoundingClientRect();

      if (rect) {
        setMenuPosition({
          x: rect.left + rect.width / 2,
          y: rect.top - 10,
        });
        setShowContextMenu(true);
      }

      onTextSelect?.(text);
    } else {
      setShowContextMenu(false);
    }
  };

  // Context menu actions
  const handleAskAI = () => {
    if (!selectedText) return;
    toast.success('Opening AI chat with your selected text...');
    // Trigger chat with selected text
    window.dispatchEvent(
      new CustomEvent('openChatWithContext', { detail: { text: selectedText } })
    );
    setShowContextMenu(false);
  };

  const handleGenerateFlashcard = async () => {
    if (!selectedText) return;
    toast.loading('Generating flashcard...');

    try {
      const response = await fetch('/api/ai/generate-flashcard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: selectedText, chapterId }),
      });

      if (response.ok) {
        const data = await response.json();
        toast.success('Flashcard created!');
        window.dispatchEvent(
          new CustomEvent('flashcardGenerated', { detail: data.flashcard })
        );
      }
    } catch (error) {
      toast.error('Failed to generate flashcard');
    }
    setShowContextMenu(false);
  };

  const handleGenerateQuiz = async () => {
    if (!selectedText) return;
    toast.loading('Generating quiz question...');

    try {
      const response = await fetch('/api/ai/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: selectedText, chapterId }),
      });

      if (response.ok) {
        const data = await response.json();
        toast.success('Quiz question created!');
        window.dispatchEvent(
          new CustomEvent('quizGenerated', { detail: data.question })
        );
      }
    } catch (error) {
      toast.error('Failed to generate quiz');
    }
    setShowContextMenu(false);
  };

  const handleExplainText = async () => {
    if (!selectedText) return;
    toast.loading('Getting explanation...');

    try {
      const response = await fetch('/api/ai/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: selectedText, chapterId }),
      });

      if (response.ok) {
        const data = await response.json();
        toast.success('Explanation ready!');
        window.dispatchEvent(
          new CustomEvent('showExplanation', { detail: data.explanation })
        );
      }
    } catch (error) {
      toast.error('Failed to get explanation');
    }
    setShowContextMenu(false);
  };

  const handleHighlight = () => {
    if (!selectedText) return;

    const newHighlight = {
      id: Date.now(),
      text: selectedText,
      color: 'yellow',
      timestamp: new Date(),
    };

    setHighlights([...highlights, newHighlight]);
    toast.success('Text highlighted!');
    setShowContextMenu(false);

    // Save to database
    saveHighlight(newHighlight);
  };

  const handleAddNote = () => {
    if (!selectedText) return;

    const note = prompt('Add your note:');
    if (note) {
      const newAnnotation = {
        id: Date.now(),
        text: selectedText,
        note,
        timestamp: new Date(),
      };

      setAnnotations([...annotations, newAnnotation]);
      toast.success('Note added!');

      // Save to database
      saveAnnotation(newAnnotation);
    }
    setShowContextMenu(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedText);
    toast.success('Copied to clipboard!');
    setShowContextMenu(false);
  };

  const handleSpeak = () => {
    if (!selectedText) return;

    const utterance = new SpeechSynthesisUtterance(selectedText);
    utterance.lang = 'en-US';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);

    toast.success('Reading text...');
    setShowContextMenu(false);
  };

  const saveHighlight = async (highlight: any) => {
    try {
      await fetch('/api/annotations/highlights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...highlight, chapterId }),
      });
    } catch (error) {
      console.error('Failed to save highlight:', error);
    }
  };

  const saveAnnotation = async (annotation: any) => {
    try {
      await fetch('/api/annotations/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...annotation, chapterId }),
      });
    } catch (error) {
      console.error('Failed to save annotation:', error);
    }
  };

  useEffect(() => {
    // Load saved highlights and annotations
    fetchAnnotations();
  }, [chapterId]);

  const fetchAnnotations = async () => {
    try {
      const response = await fetch(`/api/annotations?chapterId=${chapterId}`);
      if (response.ok) {
        const data = await response.json();
        setHighlights(data.highlights || []);
        setAnnotations(data.notes || []);
      }
    } catch (error) {
      console.error('Failed to fetch annotations:', error);
    }
  };

  return (
    <div className="relative h-full">
      {/* PDF Viewer */}
      <div
        ref={viewerRef}
        className="h-full overflow-auto bg-gray-50 p-6 select-text"
        onMouseUp={handleTextSelection}
      >
        {pdfUrl ? (
          <iframe
            src={`${pdfUrl}#view=FitH`}
            className="w-full h-full border-0"
            title="PDF Viewer"
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <BookMarked className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-2">No PDF available for this chapter</p>
              <p className="text-sm text-gray-500">
                Admin needs to upload the textbook PDF
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Context Menu */}
      {showContextMenu && (
        <Card
          className="fixed z-50 shadow-lg"
          style={{
            left: `${menuPosition.x}px`,
            top: `${menuPosition.y}px`,
            transform: 'translate(-50%, -100%)',
          }}
        >
          <CardContent className="p-2">
            <div className="flex flex-col gap-1 min-w-[200px]">
              <Button
                variant="ghost"
                size="sm"
                className="justify-start"
                onClick={handleAskAI}
              >
                <MessageSquare className="h-4 w-4 mr-2" />
                Ask AI about this
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="justify-start"
                onClick={handleExplainText}
              >
                <Lightbulb className="h-4 w-4 mr-2" />
                Explain in simple terms
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="justify-start"
                onClick={handleGenerateFlashcard}
              >
                <BookMarked className="h-4 w-4 mr-2" />
                Create Flashcard
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="justify-start"
                onClick={handleGenerateQuiz}
              >
                <FileQuestion className="h-4 w-4 mr-2" />
                Generate Quiz
              </Button>
              <div className="border-t my-1" />
              <Button
                variant="ghost"
                size="sm"
                className="justify-start"
                onClick={handleHighlight}
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Highlight
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="justify-start"
                onClick={handleAddNote}
              >
                <BookMarked className="h-4 w-4 mr-2" />
                Add Note
              </Button>
              <div className="border-t my-1" />
              <Button
                variant="ghost"
                size="sm"
                className="justify-start"
                onClick={handleSpeak}
              >
                <Volume2 className="h-4 w-4 mr-2" />
                Read Aloud
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="justify-start"
                onClick={handleCopy}
              >
                <Copy className="h-4 w-4 mr-2" />
                Copy Text
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Annotations Panel */}
      {(highlights.length > 0 || annotations.length > 0) && (
        <div className="absolute top-4 right-4 w-64">
          <Card>
            <CardContent className="p-3">
              <Tabs defaultValue="highlights">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="highlights">Highlights</TabsTrigger>
                  <TabsTrigger value="notes">Notes</TabsTrigger>
                </TabsList>
                <TabsContent value="highlights" className="space-y-2 max-h-48 overflow-y-auto">
                  {highlights.map((h) => (
                    <div key={h.id} className="p-2 bg-yellow-50 rounded text-xs">
                      {h.text.substring(0, 50)}...
                    </div>
                  ))}
                </TabsContent>
                <TabsContent value="notes" className="space-y-2 max-h-48 overflow-y-auto">
                  {annotations.map((a) => (
                    <div key={a.id} className="p-2 bg-blue-50 rounded text-xs">
                      <p className="font-medium">{a.note}</p>
                      <p className="text-gray-600 mt-1">{a.text.substring(0, 30)}...</p>
                    </div>
                  ))}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
