'use client';

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';

export default function NewItemPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: '',
    name2: '',
    description: '',
    ean: '',
    unitOfMeasure: 'STK',
    costMethod: 'AVERAGE',
    unitCost: 0,
    salesPrice: 0,
    vatPercent: 25,
    isPurchased: true,
    isSold: true,
    isInventory: true,
  });

  const handleChange = (field: string, value: any) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const salesPriceInclVat = form.salesPrice * (1 + form.vatPercent / 100);
      await api.post('/items', { ...form, salesPriceInclVat });
      router.push('/items');
    } catch (err) {
      console.error('Failed to create item', err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Ny vare</h1>
      </div>

      <form onSubmit={handleSubmit}>
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Generel information</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Navn *</Label>
              <Input id="name" value={form.name} onChange={(e) => handleChange('name', e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="name2">Navn 2</Label>
              <Input id="name2" value={form.name2} onChange={(e) => handleChange('name2', e.target.value)} />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="description">Beskrivelse</Label>
              <Input id="description" value={form.description} onChange={(e) => handleChange('description', e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ean">EAN</Label>
              <Input id="ean" value={form.ean} onChange={(e) => handleChange('ean', e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="unitOfMeasure">Enhed</Label>
              <Input id="unitOfMeasure" value={form.unitOfMeasure} onChange={(e) => handleChange('unitOfMeasure', e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Priser og kost</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="costMethod">Kostmetode</Label>
              <Select value={form.costMethod} onValueChange={(v) => handleChange('costMethod', v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="FIFO">FIFO</SelectItem>
                  <SelectItem value="LIFO">LIFO</SelectItem>
                  <SelectItem value="AVERAGE">Gennemsnit</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="unitCost">Kostpris (ekskl. moms)</Label>
              <Input id="unitCost" type="number" value={form.unitCost} onChange={(e) => handleChange('unitCost', Number(e.target.value))} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="salesPrice">Salgspris (ekskl. moms)</Label>
              <Input id="salesPrice" type="number" value={form.salesPrice} onChange={(e) => handleChange('salesPrice', Number(e.target.value))} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="vatPercent">Moms %</Label>
              <Input id="vatPercent" type="number" value={form.vatPercent} onChange={(e) => handleChange('vatPercent', Number(e.target.value))} />
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Typer</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <Checkbox id="isPurchased" checked={form.isPurchased} onCheckedChange={(v) => handleChange('isPurchased', !!v)} />
                <Label htmlFor="isPurchased">Købsvare</Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox id="isSold" checked={form.isSold} onCheckedChange={(v) => handleChange('isSold', !!v)} />
                <Label htmlFor="isSold">Salgsvare</Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox id="isInventory" checked={form.isInventory} onCheckedChange={(v) => handleChange('isInventory', !!v)} />
                <Label htmlFor="isInventory">Lagerføres</Label>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-3">
          <Button type="submit" disabled={saving}>
            {saving ? 'Gemmer...' : 'Gem vare'}
          </Button>
          <Button type="button" variant="outline" onClick={() => router.push('/items')}>
            Annuller
          </Button>
        </div>
      </form>
    </AppLayout>
  );
}
