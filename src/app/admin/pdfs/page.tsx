'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Upload, FileText, Trash2, CheckCircle, XCircle } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

export default function AdminPDFsPage() {
  const [chapters, setChapters] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState<string | null>(null);
  const [filter, setFilter] = useState({ standard: '', subject: '' });

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
  );

  useEffect(() => {
    fetchChapters();
  }, []);

  const fetchChapters = async () => {
    try {
      const token = sessionStorage.getItem('admin-token');
      const params = new URLSearchParams();
      if (filter.standard) params.append('standard', filter.standard);
      
      const response = await fetch(`/api/admin/pdfs?${params}`, {
        headers: {
          'x-admin-token': token || '',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setChapters(data.chapters);
      }
    } catch (error) {
      console.error('Error fetching chapters:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (chapterId: string, file: File) => {
    if (!file.type.includes('pdf')) {
      toast.error('Please upload a PDF file');
      return;
    }

    if (file.size > 50 * 1024 * 1024) { // 50MB limit
      toast.error('File size must be less than 50MB');
      return;
    }

    setUploading(chapterId);

    try {
      // Upload to Supabase Storage
      const fileName = `pdfs/${chapterId}/${Date.now()}-${file.name}`;
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('textbooks')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: urlData } = supabase.storage
        .from('textbooks')
        .getPublicUrl(fileName);

      // Save metadata to database
      const token = sessionStorage.getItem('admin-token');
      const response = await fetch('/api/admin/pdfs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-token': token || '',
        },
        body: JSON.stringify({
          chapterId,
          pdfUrl: urlData.publicUrl,
          pdfSize: file.size,
          pageCount: 0, // TODO: Extract page count
        }),
      });

      if (response.ok) {
        toast.success('PDF uploaded successfully!');
        fetchChapters(); // Refresh list
      } else {
        throw new Error('Failed to save PDF metadata');
      }
    } catch (error: any) {
      console.error('Upload error:', error);
      toast.error(error.message || 'Failed to upload PDF');
    } finally {
      setUploading(null);
    }
  };

  const handleDeletePDF = async (chapterId: string) => {
    if (!confirm('Are you sure you want to delete this PDF?')) return;

    try {
      const token = sessionStorage.getItem('admin-token');
      const response = await fetch(`/api/admin/pdfs?chapterId=${chapterId}`, {
        method: 'DELETE',
        headers: {
          'x-admin-token': token || '',
        },
      });

      if (response.ok) {
        toast.success('PDF deleted successfully');
        fetchChapters();
      }
    } catch (error) {
      toast.error('Failed to delete PDF');
      console.error(error);
    }
  };

  // Group chapters by subject
  const groupedChapters = chapters.reduce((acc: any, chapter: any) => {
    const key = `${chapter.subjectName || 'Unknown Subject'} - Standard ${chapter.standard || '?'}`;
    if (!acc[key]) acc[key] = [];
    acc[key].push(chapter);
    return acc;
  }, {});

  if (loading) {
    return <div className="text-center py-12">Loading chapters...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">PDF Management</h1>
          <p className="text-gray-600 mt-1">Upload and manage textbook PDFs for each chapter</p>
        </div>
        <Button onClick={fetchChapters}>Refresh</Button>
      </div>

      {/* Filter Section */}
      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label>Standard</Label>
              <select
                value={filter.standard}
                onChange={(e) => setFilter({ ...filter, standard: e.target.value })}
                className="w-full px-3 py-2 border rounded-md"
              >
                <option value="">All Standards</option>
                {[5, 6, 7, 8, 9, 10].map((std) => (
                  <option key={std} value={std}>
                    Standard {std}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <Button onClick={fetchChapters} className="w-full">
                Apply Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Chapters by Subject */}
      {Object.entries(groupedChapters).map(([subjectKey, subjectChapters]: [string, any]) => (
        <Card key={subjectKey}>
          <CardHeader>
            <CardTitle>{subjectKey}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {subjectChapters.map((chapter: any) => (
                <div
                  key={chapter._id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      {chapter.pdfUrl ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <XCircle className="h-5 w-5 text-gray-400" />
                      )}
                      <div>
                        <h3 className="font-medium text-gray-900">{chapter.title}</h3>
                        <p className="text-sm text-gray-600">
                          Chapter {chapter.order || '?'} • {chapter.description || 'No description'}
                        </p>
                        {chapter.pdfUrl && (
                          <p className="text-xs text-green-600 mt-1">
                            PDF uploaded: {new Date(chapter.pdfUploadedAt).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {chapter.pdfUrl ? (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => window.open(chapter.pdfUrl, '_blank')}
                        >
                          <FileText className="h-4 w-4 mr-2" />
                          View PDF
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDeletePDF(chapter._id)}
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </Button>
                      </>
                    ) : (
                      <div>
                        <Input
                          type="file"
                          accept="application/pdf"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) handleFileUpload(chapter._id, file);
                          }}
                          disabled={uploading === chapter._id}
                          className="hidden"
                          id={`upload-${chapter._id}`}
                        />
                        <Button
                          onClick={() => document.getElementById(`upload-${chapter._id}`)?.click()}
                          disabled={uploading === chapter._id}
                          size="sm"
                        >
                          <Upload className="h-4 w-4 mr-2" />
                          {uploading === chapter._id ? 'Uploading...' : 'Upload PDF'}
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}

      {chapters.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No chapters found. Please seed the database first.</p>
            <Button className="mt-4" onClick={() => window.open('/api/seed', '_blank')}>
              Seed Database
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
