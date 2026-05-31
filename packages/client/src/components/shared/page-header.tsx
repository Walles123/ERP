'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Plus, Download, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface PageHeaderProps {
  title: string;
  description?: string;
  onAdd?: () => void;
  onExport?: () => void;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  addLabel?: string;
}

export function PageHeader({
  title,
  description,
  onAdd,
  onExport,
  searchValue,
  onSearchChange,
  addLabel = 'Ny',
}: PageHeaderProps) {
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">{title}</h1>
          {description && (
            <p className="mt-1 text-sm text-gray-500">{description}</p>
          )}
        </div>
        <div className="flex items-center gap-3">
          {onSearchChange && (
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Søg..."
                value={searchValue}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-64 pl-9"
              />
            </div>
          )}
          {onExport && (
            <Button variant="outline" size="sm" onClick={onExport}>
              <Download className="mr-2 h-4 w-4" />
              Eksport
            </Button>
          )}
          {onAdd && (
            <Button size="sm" onClick={onAdd}>
              <Plus className="mr-2 h-4 w-4" />
              {addLabel}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
