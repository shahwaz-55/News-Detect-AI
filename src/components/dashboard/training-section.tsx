'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Zap, Lightbulb } from 'lucide-react';
import type { Metrics } from '@/app/(app)/dashboard/page';
import { suggestImprovements } from '@/ai/flows/suggest-improvements';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { motion, AnimatePresence } from 'framer-motion';

type TrainingSectionProps = {
  onTrainingComplete: (metrics: Metrics) => void;
};

const MOCK_METRICS: Metrics = {
  accuracy: 0.92,
  precision: 0.95,
  recall: 0.89,
  f1Score: 0.92,
};

const PREPROCESSING_STEPS = "Removed punctuation, converted to lowercase, removed stopwords, tokenized text.";
const MODEL_PARAMETERS = "Logistic Regression with default scikit-learn parameters. Features extracted using TF-IDF.";

export function TrainingSection({ onTrainingComplete }: TrainingSectionProps) {
  const [isTraining, setIsTraining] = useState(false);
  const [isTrained, setIsTrained] = useState(false);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [suggestions, setSuggestions] = useState('');
  const { toast } = useToast();

  const handleTrain = () => {
    setIsTraining(true);
    setTimeout(() => {
      onTrainingComplete(MOCK_METRICS);
      setIsTraining(false);
      setIsTrained(true);
      toast({
        title: "Model Trained Successfully!",
        description: "Evaluation metrics are now available below.",
      });
    }, 2500);
  };

  const handleSuggestImprovements = async () => {
    setIsSuggesting(true);
    setSuggestions('');
    try {
      const result = await suggestImprovements({
        ...MOCK_METRICS,
        preprocessingSteps: PREPROCESSING_STEPS,
        modelParameters: MODEL_PARAMETERS
      });
      setSuggestions(result.suggestions);
    } catch (error) {
      console.error('Error fetching suggestions:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not fetch AI suggestions. Please try again.',
      });
    } finally {
      setIsSuggesting(false);
    }
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Zap className="text-primary" />
          Model Training
        </CardTitle>
        <CardDescription>Start the process to train the fake news detection model on the dataset.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <h3 className="font-semibold">Preprocessing Steps</h3>
              <p className="text-sm text-muted-foreground">{PREPROCESSING_STEPS}</p>
            </div>
            <div>
              <h3 className="font-semibold">Model Details</h3>
              <p className="text-sm text-muted-foreground">{MODEL_PARAMETERS}</p>
            </div>
        </div>
      </CardContent>
      <div className="flex flex-wrap items-center justify-end gap-4 border-t bg-muted/50 p-4">
        <AnimatePresence>
        {isTrained && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
            >
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline" onClick={handleSuggestImprovements}>
                    {isSuggesting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Lightbulb className="mr-2 h-4 w-4" />}
                    Get AI Suggestions
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>AI-Powered Suggestions</AlertDialogTitle>
                    <AlertDialogDescription>
                      Here are some suggestions from our AI to improve model performance based on the current metrics.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <div className="max-h-[400px] overflow-y-auto rounded-md border bg-secondary/50 p-4 text-sm">
                    {isSuggesting ? <div className="flex justify-center items-center h-24"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div> : <p className="whitespace-pre-wrap">{suggestions}</p>}
                  </div>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Close</AlertDialogCancel>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </motion.div>
        )}
        </AnimatePresence>
        <Button onClick={handleTrain} disabled={isTraining || isTrained} className="w-full sm:w-auto">
          {isTraining && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isTraining ? 'Training Model...' : isTrained ? 'Model Trained' : 'Train Model'}
        </Button>
      </div>
    </Card>
  );
}
