'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { sampleDataset } from '@/lib/dataset';
import { BookCopy } from 'lucide-react';

export function DatasetInsights() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BookCopy className="text-primary" />
          Dataset Insights
        </CardTitle>
        <CardDescription>A glimpse into the data used to train the model. The dataset contains both real and fake news examples.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="max-h-[300px] overflow-y-auto rounded-md border">
          <Table>
            <TableHeader className="sticky top-0 bg-muted/50">
              <TableRow>
                <TableHead className="w-[120px]">Label</TableHead>
                <TableHead>Text Snippet</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sampleDataset.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <Badge variant={item.label === 'FAKE' ? 'destructive' : 'default'} className={cn(item.label === 'REAL' && 'bg-green-600')}>
                      {item.label}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{item.text}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
