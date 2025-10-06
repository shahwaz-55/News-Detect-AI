'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Check, X, AlertTriangle } from 'lucide-react';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';

type Prediction = 'REAL' | 'FAKE' | null;

// A simple keyword-based detection for simulation
const FAKE_NEWS_KEYWORDS = ['shocking', 'unbelievable', 'conspiracy', 'secret', 'exposed', 'cover-up', 'hoax', 'miracle'];

export function PredictionTool() {
  const [text, setText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [prediction, setPrediction] = useState<Prediction>(null);

  const handleAnalyze = () => {
    if (!text.trim()) return;

    setIsLoading(true);
    setPrediction(null);

    setTimeout(() => {
      const lowerCaseText = text.toLowerCase();
      const isFake = FAKE_NEWS_KEYWORDS.some(keyword => lowerCaseText.includes(keyword));
      setPrediction(isFake ? 'FAKE' : 'REAL');
      setIsLoading(false);
    }, 1500);
  };

  return (
    <Card id="predict">
      <CardHeader>
        <CardTitle>Real-time Prediction Tool</CardTitle>
        <CardDescription>Enter a news article text to predict if it is REAL or FAKE.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <Textarea
          placeholder="Paste your news article here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={8}
        />
        <div className="flex justify-between items-center">
          <div className="w-48 h-10">
            <AnimatePresence>
            {prediction && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 20
                  }}
                >
                  <Badge variant={prediction === 'FAKE' ? 'destructive' : 'default'} className={cn(
                    "flex items-center gap-2 text-lg px-4 py-2",
                    prediction === 'REAL' && 'bg-green-600 hover:bg-green-700'
                  )}>
                    {prediction === 'FAKE' ? <AlertTriangle className="h-5 w-5" /> : <Check className="h-5 w-5" />}
                    Prediction: {prediction}
                  </Badge>
                </motion.div>
            )}
            </AnimatePresence>
          </div>
          <Button onClick={handleAnalyze} disabled={isLoading || !text.trim()} className="w-32">
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Analyze'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
