'use client';

import React from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, ShoppingCart, Users, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const kpiData = [
  {
    title: 'Omsætning (MTD)',
    value: 'kr 2.450.000',
    change: '+12.5%',
    positive: true,
    icon: DollarSign,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    title: 'Åbne ordrer',
    value: '47',
    change: '+3',
    positive: false,
    icon: ShoppingCart,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    title: 'Kunder',
    value: '128',
    change: '+5.2%',
    positive: true,
    icon: Users,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    title: 'Årets resultat',
    value: 'kr 890.000',
    change: '+8.1%',
    positive: true,
    icon: TrendingUp,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
];

const recentOrders = [
  { no: 'SO-2026-0042', customer: 'ABC Company', amount: 45000, status: 'PENDING_APPROVAL', date: '31-05-2026' },
  { no: 'SO-2026-0041', customer: 'Nordic Tech A/S', amount: 128000, status: 'APPROVED', date: '30-05-2026' },
  { no: 'SO-2026-0040', customer: 'Danske Materialer', amount: 8900, status: 'SHIPPED', date: '29-05-2026' },
  { no: 'SO-2026-0039', customer: 'Euro Parts GmbH', amount: 67000, status: 'INVOICED', date: '28-05-2026' },
  { no: 'SO-2026-0038', customer: 'Local Shop ApS', amount: 12300, status: 'DRAFT', date: '28-05-2026' },
];

export default function DashboardPage() {
  return (
    <AppLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">Overblik over din virksomhed</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-500">
                  {kpi.title}
                </CardTitle>
                <div className={`rounded-lg p-2 ${kpi.bgColor}`}>
                  <Icon className={`h-4 w-4 ${kpi.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpi.value}</div>
                <div className={`mt-1 flex items-center text-sm ${kpi.positive ? 'text-green-600' : 'text-red-600'}`}>
                  {kpi.positive ? <ArrowUpRight className="mr-1 h-4 w-4" /> : <ArrowDownRight className="mr-1 h-4 w-4" />}
                  {kpi.change} fra sidste måned
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Seneste salgsordrer</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div key={order.no} className="flex items-center justify-between rounded-lg border p-3">
                  <div>
                    <div className="font-medium">{order.no}</div>
                    <div className="text-sm text-gray-500">{order.customer}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">{order.amount.toLocaleString('da-DK')} kr</div>
                    <div className="text-xs text-gray-400">{order.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Hurtige links</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Ny kunde', href: '/customers/new' },
                { label: 'Ny ordre', href: '/orders/new' },
                { label: 'Bogfør', href: '/finance/journal' },
                { label: 'Lageroptælling', href: '/inventory/count' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="rounded-lg border p-4 text-center text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
