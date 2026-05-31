'use client';

import React from 'react';
import { Badge } from '@/components/ui/badge';
import { statusColors } from '@/lib/utils';

export function StatusBadge({ status }: { status: string }) {
  const colorClass = statusColors[status] || 'bg-gray-100 text-gray-700';
  return (
    <Badge variant="outline" className={colorClass}>
      {status}
    </Badge>
  );
}
