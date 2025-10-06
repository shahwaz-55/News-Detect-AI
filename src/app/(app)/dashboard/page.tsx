'use client';

import { useState } from 'react';
import Header from '@/components/layout/header';
import { TrainingSection } from '@/components/dashboard/training-section';
import { EvaluationSection } from '@/components/dashboard/evaluation-section';
import { WordFrequencyChart } from '@/components/dashboard/word-frequency-chart';
import { PredictionTool } from '@/components/dashboard/prediction-tool';
import { AnimatePresence, motion } from 'framer-motion';
import { DatasetInsights } from '@/components/dashboard/dataset-insights';
import { ArticleSummarizer } from '@/components/dashboard/article-summarizer';

export type Metrics = {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
};

export default function DashboardPage() {
  const [isTrained, setIsTrained] = useState(false);
  const [metrics, setMetrics] = useState<Metrics | null>(null);

  const handleTrainingComplete = (newMetrics: Metrics) => {
    setMetrics(newMetrics);
    setIsTrained(true);
  };

  return (
    <div className="flex h-full min-h-screen flex-col">
      <Header title="Dashboard" />
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
        <div className="mx-auto grid max-w-7xl gap-8">
          <TrainingSection onTrainingComplete={handleTrainingComplete} />
          
          <AnimatePresence>
            {isTrained && metrics && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="grid gap-8"
              >
                <EvaluationSection metrics={metrics} />
                <DatasetInsights />
                <WordFrequencyChart />
              </motion.div>
            )}
          </AnimatePresence>
          <ArticleSummarizer />
          <PredictionTool />
        </div>
      </main>
    </div>
  );
}
