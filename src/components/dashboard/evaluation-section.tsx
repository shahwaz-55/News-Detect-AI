'use client';

import { useState } from 'react';
import { MetricsCard } from './metrics-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { explainModelEvaluation } from '@/ai/flows/explain-model-evaluation';
import { Loader2, HelpCircle, CheckCircle, Crosshair, Goal, GitMerge } from 'lucide-react';
import type { Metrics } from '@/app/(app)/dashboard/page';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '../ui/skeleton';

type EvaluationSectionProps = {
  metrics: Metrics;
};

export function EvaluationSection({ metrics }: EvaluationSectionProps) {
  const [explanation, setExplanation] = useState('');
  const [isExplaining, setIsExplaining] = useState(false);
  const { toast } = useToast();

  const handleExplain = async () => {
    if (explanation) return; 
    setIsExplaining(true);
    try {
      const result = await explainModelEvaluation(metrics);
      setExplanation(result.explanation);
    } catch (error) {
      console.error('Error fetching explanation:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not fetch AI explanation. Please try again.',
      });
    } finally {
      setIsExplaining(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Model Evaluation</CardTitle>
        <CardDescription>
          Here are the performance metrics of the trained Logistic Regression model.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetricsCard
            title="Accuracy"
            value={`${(metrics.accuracy * 100).toFixed(1)}%`}
            icon={CheckCircle}
            description="Overall correct predictions"
          />
          <MetricsCard
            title="Precision"
            value={`${(metrics.precision * 100).toFixed(1)}%`}
            icon={Crosshair}
            description="Of positive predictions, how many were correct"
          />
          <MetricsCard
            title="Recall"
            value={`${(metrics.recall * 100).toFixed(1)}%`}
            icon={Goal}
            description="Of all actual positives, how many were found"
          />
          <MetricsCard
            title="F1-Score"
            value={`${metrics.f1Score.toFixed(2)}`}
            icon={GitMerge}
            description="Harmonic mean of precision and recall"
          />
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="mx-auto" onClick={handleExplain}>
              <HelpCircle className="mr-2 h-4 w-4" />
              Explain these metrics with AI
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[625px]">
            <DialogHeader>
              <DialogTitle>Understanding Your Model's Performance</DialogTitle>
            </DialogHeader>
            <div className="prose prose-sm max-w-none dark:prose-invert">
              {isExplaining && <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
                </div>}
              {!isExplaining && explanation && (
                <p className="whitespace-pre-wrap">{explanation}</p>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
