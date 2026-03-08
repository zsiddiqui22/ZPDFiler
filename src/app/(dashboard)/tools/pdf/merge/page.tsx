'use client';

import { useState, useCallback } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { DropZone } from '@/components/ui/dropdown-zone';
import { AdWrapper } from '@/components/ads/ad-wrapper';
import { ToolResultAd } from '@/components/ads/ad-unit';
import { 
  FileText, 
  Trash2, 
  Download, 
  GripVertical,
  ArrowUp,
  ArrowDown,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import { formatBytes } from '@/lib/utils';

interface PDFFile {
  id: string;
  file: File;
  name: string;
  size: number;
  pageCount?: number;
}

type ProcessingStatus = 'idle' | 'processing' | 'success' | 'error';

export default function MergePDFPage() {
  const { plan } = useAuth();
  const [files, setFiles] = useState<PDFFile[]>([]);
  const [status, setStatus] = useState<ProcessingStatus>('idle');
  const [progress, setProgress] = useState(0);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleDrop = useCallback((acceptedFiles: File[]) => {
    const pdfFiles = acceptedFiles.filter(
      (file) => file.type === 'application/pdf'
    );

    const newFiles: PDFFile[] = pdfFiles.map((file) => ({
      id: crypto.randomUUID(),
      file,
      name: file.name,
      size: file.size,
    }));

    setFiles((prev) => [...prev, ...newFiles]);
    setStatus('idle');
    setResultUrl(null);
    setError(null);
  }, []);

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const moveFile = (index: number, direction: 'up' | 'down') => {
    const newFiles = [...files];
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (newIndex < 0 || newIndex >= files.length) return;
    
    [newFiles[index], newFiles[newIndex]] = [newFiles[newIndex], newFiles[index]];
    setFiles(newFiles);
  };

  const handleMerge = async () => {
    if (files.length < 2) {
      setError('Please add at least 2 PDF files to merge');
      return;
    }

    setStatus('processing');
    setProgress(0);
    setError(null);

    try {
      const formData = new FormData();
      files.forEach((f, index) => {
        formData.append(`files`, f.file);
      });

      // Simulate progress for demo
      const progressInterval = setInterval(() => {
        setProgress((prev) => Math.min(prev + 10, 90));
      }, 200);

      const response = await fetch('/api/tools/pdf/merge', {
        method: 'POST',
        body: formData,
      });

      clearInterval(progressInterval);

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error?.message || 'Failed to merge PDFs');
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      
      setResultUrl(url);
      setProgress(100);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'An error occurred');
    }
  };

  const handleDownload = () => {
    if (!resultUrl) return;
    
    const link = document.createElement('a');
    link.href = resultUrl;
    link.download = 'merged.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AdWrapper>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Merge PDF</h1>
              <p className="text-gray-500 dark:text-gray-400">
                Combine multiple PDF files into one document
              </p>
            </div>
          </div>
        </div>

        {/* Upload Area */}
        <Card variant="bordered">
          <CardContent className="pt-6">
            <DropZone
              onDrop={handleDrop}
              accept={{ 'application/pdf': ['.pdf'] }}
              maxFiles={20}
              maxSize={50 * 1024 * 1024}
            />
          </CardContent>
        </Card>

        {/* File List */}
        {files.length > 0 && (
          <Card variant="bordered">
            <CardHeader>
              <CardTitle className="text-lg">
                Files to Merge ({files.length})
              </CardTitle>
              <CardDescription>
                Drag to reorder or use arrows. Files will be merged in this order.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {files.map((file, index) => (
                  <div
                    key={file.id}
                    className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg group"
                  >
                    <GripVertical className="w-4 h-4 text-gray-400 cursor-grab" />
                    
                    <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 rounded flex items-center justify-center flex-shrink-0">
                      <FileText className="w-4 h-4 text-red-600" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{file.name}</p>
                      <p className="text-sm text-gray-500">{formatBytes(file.size)}</p>
                    </div>

                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => moveFile(index, 'up')}
                        disabled={index === 0}
                      >
                        <ArrowUp className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => moveFile(index, 'down')}
                        disabled={index === files.length - 1}
                      >
                        <ArrowDown className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFile(file.id)}
                        className="text-red-500 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="mt-6 flex items-center justify-between">
                <Button
                  variant="outline"
                  onClick={() => setFiles([])}
                >
                  Clear All
                </Button>
                
                <Button
                  onClick={handleMerge}
                  disabled={files.length < 2 || status === 'processing'}
                  isLoading={status === 'processing'}
                >
                  Merge {files.length} PDFs
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Progress */}
        {status === 'processing' && (
          <Card variant="bordered">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="font-medium mb-2">Merging PDFs...</p>
                <Progress value={progress} className="mb-2" />
                <p className="text-sm text-gray-500">{progress}% complete</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Error */}
        {status === 'error' && error && (
          <Card variant="bordered" className="border-red-200 dark:border-red-800">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 text-red-600">
                <AlertCircle className="w-5 h-5" />
                <p>{error}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Result */}
        {status === 'success' && resultUrl && (
          <Card variant="bordered" className="border-green-200 dark:border-green-800">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  <div>
                    <p className="font-medium">PDFs merged successfully!</p>
                    <p className="text-sm text-gray-500">
                      Your file is ready for download
                    </p>
                  </div>
                </div>
                
                <Button onClick={handleDownload}>
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Ad for free users after result */}
        {status === 'success' && plan === 'free' && (
          <ToolResultAd />
        )}

        {/* Features */}
        <Card variant="bordered">
          <CardHeader>
            <CardTitle className="text-lg">Features</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="grid sm:grid-cols-2 gap-3">
              <li className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Merge unlimited PDF files
              </li>
              <li className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Reorder pages before merging
              </li>
              <li className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Preview before download
              </li>
              <li className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Secure processing
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </AdWrapper>
  );
}
