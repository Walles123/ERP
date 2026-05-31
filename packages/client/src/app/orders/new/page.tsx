'use client';

import React, { useState, useEffect } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useRouter, useSearchParams } from 'next/navigation';
import { api } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';
import { Trash2, Plus } from 'lucide-react';
import type { Customer, Item } from '@/lib/types';

interface OrderLine {
  itemId: string;
  description: string;
  quantity: number;
  unitPrice: number;
  unitOfMeasure: string;
  vatPercent: number;
  netAmount: number;
  vatAmount: number;
  grossAmount: number;
}

export default function NewSalesOrderPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [saving, setSaving] = useState(false);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [form, setForm] = useState({
    customerId: searchParams.get('customer') || '',
    orderDate: new Date().toISOString().split('T')[0],
    requestedDeliveryDate: '',
    description: '',
    paymentTermsCode: '30D',
    currencyCode: 'DKK',
  });
  const [lines, setLines] = useState<OrderLine[]>([
    { itemId: '', description: '', quantity: 1, unitPrice: 0, unitOfMeasure: 'STK', vatPercent: 25, netAmount: 0, vatAmount: 0, grossAmount: 0 },
  ]);

  useEffect(() => {
    const load = async () => {
      try {
        const [custRes, itemsRes] = await Promise.all([
          api.get<{ data: Customer[] }>('/customers'),
          api.get<{ data: Item[] }>('/items'),
        ]);
        setCustomers(custRes.data);
        setItems(itemsRes.data);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  const addLine = () => {
    setLines([...lines, { itemId: '', description: '', quantity: 1, unitPrice: 0, unitOfMeasure: 'STK', vatPercent: 25, netAmount: 0, vatAmount: 0, grossAmount: 0 }]);
  };

  const removeLine = (index: number) => {
    if (lines.length > 1) {
      setLines(lines.filter((_, i) => i !== index));
    }
  };

  const updateLine = (index: number, field: string, value: any) => {
    const newLines = [...lines];
    (newLines[index] as any)[field] = value;

    if (field === 'itemId') {
      const item = items.find((i) => i.id === value);
      if (item) {
        newLines[index].unitPrice = item.salesPrice;
        newLines[index].description = item.name;
        newLines[index].unitOfMeasure = item.unitOfMeasure;
        newLines[index].vatPercent = item.vatPercent;
      }
    }

    if (field === 'quantity' || field === 'unitPrice') {
      const qty = newLines[index].quantity;
      const price = newLines[index].unitPrice;
      const vatPct = newLines[index].vatPercent;
      const net = qty * price;
      newLines[index].netAmount = net;
      newLines[index].vatAmount = net * (vatPct / 100);
      newLines[index].grossAmount = net * (1 + vatPct / 100);
    }

    setLines(newLines);
  };

  const totals = lines.reduce(
    (acc, l) => ({
      net: acc.net + l.netAmount,
      vat: acc.vat + l.vatAmount,
      gross: acc.gross + l.grossAmount,
    }),
    { net: 0, vat: 0, gross: 0 },
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/sales-orders', {
        ...form,
        lines: lines.map((l, i) => ({ ...l, lineNo: i + 1 })),
      });
      router.push('/orders');
    } catch (err) {
      console.error('Failed to create order', err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Ny salgsordre</h1>
      </div>

      <form onSubmit={handleSubmit}>
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Ordrehoved</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="customerId">Kunde *</Label>
              <select
                id="customerId"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={form.customerId}
                onChange={(e) => setForm({ ...form, customerId: e.target.value })}
                required
              >
                <option value="">Vælg kunde...</option>
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.customerNo} — {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="orderDate">Ordredato *</Label>
              <Input id="orderDate" type="date" value={form.orderDate} onChange={(e) => setForm({ ...form, orderDate: e.target.value })} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="requestedDeliveryDate">Ønsket levering</Label>
              <Input id="requestedDeliveryDate" type="date" value={form.requestedDeliveryDate} onChange={(e) => setForm({ ...form, requestedDeliveryDate: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="paymentTermsCode">Betalingsbetingelser</Label>
              <Input id="paymentTermsCode" value={form.paymentTermsCode} onChange={(e) => setForm({ ...form, paymentTermsCode: e.target.value })} />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="description">Notat</Label>
              <Input id="description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Ordrelinjer</CardTitle>
            <Button type="button" variant="outline" size="sm" onClick={addLine}>
              <Plus className="mr-2 h-4 w-4" />
              Linje
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {lines.map((line, i) => (
                <div key={i} className="flex gap-2 items-end rounded-lg border p-3">
                  <div className="flex-1 space-y-1">
                    <Label className="text-xs">Vare</Label>
                    <select
                      className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm"
                      value={line.itemId}
                      onChange={(e) => updateLine(i, 'itemId', e.target.value)}
                    >
                      <option value="">Vælg...</option>
                      {items.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.itemNo} — {item.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="w-20 space-y-1">
                    <Label className="text-xs">Antal</Label>
                    <Input type="number" value={line.quantity} onChange={(e) => updateLine(i, 'quantity', Number(e.target.value))} />
                  </div>
                  <div className="w-24 space-y-1">
                    <Label className="text-xs">Pris</Label>
                    <Input type="number" value={line.unitPrice} onChange={(e) => updateLine(i, 'unitPrice', Number(e.target.value))} />
                  </div>
                  <div className="w-24 space-y-1">
                    <Label className="text-xs">Netto</Label>
                    <div className="h-9 flex items-center text-sm font-medium">{formatCurrency(line.netAmount)}</div>
                  </div>
                  <Button type="button" variant="ghost" size="icon" className="text-red-500" onClick={() => removeLine(i)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>

            <div className="mt-4 border-t pt-4">
              <div className="flex justify-end space-x-8 text-sm">
                <div>
                  <span className="text-gray-500">Netto:</span>
                  <span className="ml-2 font-medium">{formatCurrency(totals.net)}</span>
                </div>
                <div>
                  <span className="text-gray-500">Moms:</span>
                  <span className="ml-2 font-medium">{formatCurrency(totals.vat)}</span>
                </div>
                <div>
                  <span className="text-gray-500">Total:</span>
                  <span className="ml-2 font-bold">{formatCurrency(totals.gross)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-3">
          <Button type="submit" disabled={saving}>
            {saving ? 'Gemmer...' : 'Gem ordre'}
          </Button>
          <Button type="button" variant="outline" onClick={() => router.push('/orders')}>
            Annuller
          </Button>
        </div>
      </form>
    </AppLayout>
  );
}
