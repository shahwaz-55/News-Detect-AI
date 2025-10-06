'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

const chartData = [
  { word: 'said', real: 120, fake: 90 },
  { word: 'government', real: 100, fake: 110 },
  { word: 'people', real: 80, fake: 85 },
  { word: 'shocking', real: 5, fake: 150 },
  { word: 'secret', real: 10, fake: 130 },
  { word: 'exposed', real: 8, fake: 125 },
  { word: 'cover-up', real: 2, fake: 115 },
];

const chartConfig = {
  real: {
    label: 'Real News',
    color: 'hsl(var(--chart-1))',
  },
  fake: {
    label: 'Fake News',
    color: 'hsl(var(--chart-2))',
  },
} satisfies ChartConfig;

export function WordFrequencyChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Frequent Words</CardTitle>
        <CardDescription>Comparison of word frequency in real vs. fake news articles.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <ResponsiveContainer>
            <BarChart data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="word" tickLine={false} tickMargin={10} axisLine={false} />
              <YAxis />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Bar dataKey="real" fill="var(--color-real)" radius={4} />
              <Bar dataKey="fake" fill="var(--color-fake)" radius={4} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
