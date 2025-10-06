'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Check, AlertTriangle } from 'lucide-react';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import { classifyNewsArticle } from '@/ai/flows/classify-news-article';
import { useToast } from '@/hooks/use-toast';

type Prediction = 'REAL' | 'FAKE' | null;

export function PredictionTool() {
  const [text, setText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [prediction, setPrediction] = useState<Prediction>(null);
  const [reasoning, setReasoning] = useState('');
  const { toast } = useToast();

  const handleAnalyze = async () => {
    if (!text.trim()) return;

    setIsLoading(true);
    setPrediction(null);
    setReasoning('');

    try {
      const result = await classifyNewsArticle({ articleText: text });
      setPrediction(result.classification);
      setReasoning(result.reasoning);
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

  return (
    <Card id="predict">
      <CardHeader>
        <CardTitle>Real-time Prediction Tool</CardTitle>
        <CardDescription>Enter a news article text to predict if it is REAL or FAKE using AI.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <Textarea
          placeholder="Paste your news article here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={8}
        />
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="w-full sm:w-auto min-h-[40px]">
            <AnimatePresence>
            {prediction && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-2"
                >
                  <Badge variant={prediction === 'FAKE' ? 'destructive' : 'default'} className={cn(
                    "flex items-center gap-2 text-lg px-4 py-2",
                    prediction === 'REAL' && 'bg-green-600 hover:bg-green-700'
                  )}>
                    {prediction === 'FAKE' ? <AlertTriangle className="h-5 w-5" /> : <Check className="h-5 w-5" />}
                    Prediction: {prediction}
                  </Badge>
                  <p className="text-sm text-muted-foreground italic">{reasoning}</p>
                </motion.div>
            )}
            </AnimatePresence>
          </div>
          <Button onClick={handleAnalyze} disabled={isLoading || !text.trim()} className="w-full sm:w-32">
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Analyze'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
