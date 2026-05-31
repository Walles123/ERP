'use client';

import React from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, TrendingUp, DollarSign, PieChart } from 'lucide-react';

export default function ReportsPage() {
  return (
    <AppLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Rapporter</h1>
        <p className="mt-1 text-sm text-gray-500">Oversigter, KPI'er og analyser</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[
          { title: 'Salgsrapport', desc: 'Omsætning pr. kunde, pr. vare', icon: TrendingUp, color: 'text-blue-600', bgColor: 'bg-blue-50' },
          { title: 'Resultatopgørelse', desc: 'Indtægter og omkostninger', icon: DollarSign, color: 'text-green-600', bgColor: 'bg-green-50' },
          { title: 'Balance', desc: 'Aktiver, passiver, egenkapital', icon: PieChart, color: 'text-purple-600', bgColor: 'bg-purple-50' },
          { title: 'Momsrapport', desc: 'Salgsmoms, købsmoms, afstemning', icon: BarChart3, color: 'text-orange-600', bgColor: 'bg-orange-50' },
          { title: 'Debitorrapport', desc: 'Skyldige beløb, aldring', icon: TrendingUp, color: 'text-red-600', bgColor: 'bg-red-50' },
          { title: 'Kreditorrapport', desc: 'Forfaldne betalinger', icon: TrendingUp, color: 'text-yellow-600', bgColor: 'bg-yellow-50' },
        ].map((report) => {
          const Icon = report.icon;
          return (
            <Card key={report.title} className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <div className={`rounded-lg p-2 ${report.bgColor}`}>
                  <Icon className={`h-5 w-5 ${report.color}`} />
                </div>
                <div>
                  <CardTitle className="text-base">{report.title}</CardTitle>
                  <p className="text-xs text-gray-500 mt-0.5">{report.desc}</p>
                </div>
              </CardHeader>
            </Card>
          );
        })}
      </div>
    </AppLayout>
  );
}
