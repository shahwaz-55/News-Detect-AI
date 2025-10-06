'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Check, AlertTriangle, Download, Trash2, Upload, History } from 'lucide-react';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import { classifyNewsArticle } from '@/ai/flows/classify-news-article';
import { useToast } from '@/hooks/use-toast';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';

type PredictionResult = {
  text: string;
  prediction: 'REAL' | 'FAKE';
  reasoning: string;
  timestamp: string;
};

export function PredictionTool() {
  const [text, setText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentPrediction, setCurrentPrediction] = useState<Omit<PredictionResult, 'text' | 'timestamp'> | null>(null);
  const [history, setHistory] = useState<PredictionResult[]>([]);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAnalyze = async () => {
    if (!text.trim()) return;

    setIsLoading(true);
    setCurrentPrediction(null);

    try {
      const result = await classifyNewsArticle({ articleText: text });
      const newPrediction: PredictionResult = {
        text: text,
        prediction: result.classification,
        reasoning: result.reasoning,
        timestamp: new Date().toLocaleString(),
      };
      setCurrentPrediction({ prediction: newPrediction.prediction, reasoning: newPrediction.reasoning });
      setHistory(prev => [newPrediction, ...prev]);
      setText('');
    } catch (error) {
      console.error('Error classifying article:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not get AI prediction. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownloadCSV = () => {
    if (history.length === 0) {
      toast({
        variant: 'destructive',
        title: 'No History',
        description: 'There is no prediction history to download.',
      });
      return;
    }
    const headers = ['Timestamp', 'Prediction', 'Reasoning', 'Text'];
    const csvContent = [
      headers.join(','),
      ...history.map(item => [
        `"${item.timestamp}"`,
        `"${item.prediction}"`,
        `"${item.reasoning.replace(/"/g, '""')}"`,
        `"${item.text.replace(/"/g, '""').substring(0, 100)}..."`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.href) {
      URL.revokeObjectURL(link.href);
    }
    link.href = URL.createObjectURL(blob);
    link.download = `prediction_history_${new Date().toISOString()}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const handleClearHistory = () => {
    setHistory([]);
    toast({
      title: 'History Cleared',
      description: 'Your prediction history has been cleared.',
    });
  }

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

  return (
    <>
      <Card id="predict">
        <CardHeader>
          <CardTitle>Real-time Prediction Tool</CardTitle>
          <CardDescription>Enter a news article text to predict if it is REAL or FAKE using AI. You can also upload a .txt file.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <Textarea
            placeholder="Paste your news article here or upload a file..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={8}
          />
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="w-full sm:w-auto min-h-[40px]">
              <AnimatePresence>
              {currentPrediction && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-2"
                  >
                    <Badge variant={currentPrediction.prediction === 'FAKE' ? 'destructive' : 'default'} className={cn(
                      "flex items-center gap-2 text-lg px-4 py-2",
                      currentPrediction.prediction === 'REAL' && 'bg-green-600 hover:bg-green-700'
                    )}>
                      {currentPrediction.prediction === 'FAKE' ? <AlertTriangle className="h-5 w-5" /> : <Check className="h-5 w-5" />}
                      Prediction: {currentPrediction.prediction}
                    </Badge>
                    <p className="text-sm text-muted-foreground italic">{currentPrediction.reasoning}</p>
                  </motion.div>
              )}
              </AnimatePresence>
            </div>
            <div className="flex w-full sm:w-auto sm:justify-end gap-2">
              <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept=".txt" className="hidden" />
              <Button onClick={triggerFileUpload} variant="outline" className="w-full sm:w-auto">
                <Upload className="h-4 w-4 mr-2" />
                Upload File
              </Button>
              <Button onClick={handleAnalyze} disabled={isLoading || !text.trim()} className="w-full sm:w-32">
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Analyze'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <AnimatePresence>
        {history.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            id="history"
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <History />
                    Prediction History
                  </CardTitle>
                  <CardDescription>A log of your recent analyses.</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" onClick={handleDownloadCSV}>
                    <Download className="h-4 w-4" />
                    <span className="sr-only">Download CSV</span>
                  </Button>
                  <Button variant="destructive" size="icon" onClick={handleClearHistory}>
                    <Trash2 className="h-4 w-4" />
                    <span className="sr-only">Clear History</span>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="max-h-[300px] overflow-y-auto rounded-md border">
                  <Table>
                    <TableHeader className="sticky top-0 bg-muted/50">
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Prediction</TableHead>
                        <TableHead>Article Snippet</TableHead>
                        <TableHead>Reasoning</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {history.map((item, index) => (
                        <TableRow key={index}>
                          <TableCell className="text-xs">{item.timestamp}</TableCell>
                          <TableCell>
                            <Badge variant={item.prediction === 'FAKE' ? 'destructive' : 'default'} className={cn(item.prediction === 'REAL' && 'bg-green-600')}>
                              {item.prediction}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground italic">"{item.text.substring(0, 50)}..."</TableCell>
                          <TableCell className="text-sm">{item.reasoning}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
