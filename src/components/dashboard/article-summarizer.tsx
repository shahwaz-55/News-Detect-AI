// src/components/dashboard/article-summarizer.tsx
'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Upload, FileText, X } from 'lucide-react';
import { summarizeNewsArticle } from '@/ai/flows/summarize-news-article';
import { useToast } from '@/hooks/use-toast';
import { AnimatePresence, motion } from 'framer-motion';

export function ArticleSummarizer() {
  const [text, setText] = useState('');
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSummarize = async () => {
    if (!text.trim()) return;
    setIsLoading(true);
    setSummary('');
    try {
      const result = await summarizeNewsArticle({ articleText: text });
      setSummary(result.summary);
    } catch (error) {
      console.error('Error summarizing article:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not summarize the article. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const fileContent = e.target?.result as string;
        setText(fileContent);
      };
      reader.onerror = () => {
        toast({
          variant: 'destructive',
          title: 'Error reading file',
          description: 'Could not read the selected file. Please try again.',
        });
      };
      reader.readAsText(file);
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  const clearAll = () => {
    setText('');
    setSummary('');
  };

  return (
    <Card id="summarize">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText />
          Article Summarizer
        </CardTitle>
        <CardDescription>
          Paste a long news article or upload a file to get a concise summary from our AI.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <Textarea
          placeholder="Paste your news article here to summarize it..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={8}
        />

        <div className="flex justify-end gap-2">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".txt"
            className="hidden"
          />
          <Button onClick={triggerFileUpload} variant="outline">
            <Upload className="mr-2 h-4 w-4" />
            Upload File
          </Button>
          <Button onClick={handleSummarize} disabled={isLoading || !text.trim()}>
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Summarize'}
          </Button>
           { (text || summary) &&
             <Button variant="ghost" size="icon" onClick={clearAll}>
                <X className="h-4 w-4" />
             </Button>
           }
        </div>

        <AnimatePresence>
          {summary && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <div className="mt-4 rounded-md border bg-muted/50 p-4">
                <h3 className="mb-2 font-semibold">Summary</h3>
                <p className="text-sm text-muted-foreground">{summary}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
