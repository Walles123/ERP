'use client';

import React, { useState, useEffect } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useRouter, useParams } from 'next/navigation';
import { api } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';
import type { Item } from '@/lib/types';

export default function ItemDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [item, setItem] = useState<Item | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<any>({});

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get<{ data: Item }>(`/items/${params.id}`);
        const i = res.data;
        setItem(i);
        setForm({
          name: i.name,
          name2: i.name2 || '',
          description: i.description || '',
          ean: i.ean || '',
          unitOfMeasure: i.unitOfMeasure,
          costMethod: i.costMethod,
          unitCost: i.unitCost,
          salesPrice: i.salesPrice,
          vatPercent: i.vatPercent,
          isPurchased: i.isPurchased,
          isSold: i.isSold,
          isInventory: i.isInventory,
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [params.id]);

  const handleSave = async () => {
    try {
      const salesPriceInclVat = form.salesPrice * (1 + form.vatPercent / 100);
      const res = await api.put<{ data: Item }>(`/items/${params.id}`, { ...form, salesPriceInclVat });
      setItem(res.data);
      setEditing(false);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <AppLayout>
        <div className="flex h-48 items-center justify-center">Indlæser...</div>
      </AppLayout>
    );
  }

  if (!item) {
    return (
      <AppLayout>
        <div className="flex h-48 items-center justify-center text-gray-500">Vare ikke fundet</div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">{item.name}</h1>
          <p className="text-sm text-gray-500">{item.itemNo} · {item.ean || 'Ingen EAN'}</p>
        </div>
        <div className="flex gap-3">
          {editing ? (
            <>
              <Button onClick={handleSave}>Gem</Button>
              <Button variant="outline" onClick={() => setEditing(false)}>Annuller</Button>
            </>
          ) : (
            <Button onClick={() => setEditing(true)}>Rediger</Button>
          )}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Generel info</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {editing ? (
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label>Navn</Label>
                  <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Navn 2</Label>
                  <Input value={form.name2} onChange={(e) => setForm({ ...form, name2: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Beskrivelse</Label>
                  <Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>EAN</Label>
                    <Input value={form.ean} onChange={(e) => setForm({ ...form, ean: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <Label>Enhed</Label>
                    <Input value={form.unitOfMeasure} onChange={(e) => setForm({ ...form, unitOfMeasure: e.target.value })} />
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-500">Beskrivelse</span>
                  <span>{item.description || '-'}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-500">EAN</span>
                  <span>{item.ean || '-'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Enhed</span>
                  <span>{item.unitOfMeasure}</span>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Priser</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {editing ? (
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Kostmetode</Label>
                  <Select value={form.costMethod} onValueChange={(v) => setForm({ ...form, costMethod: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="FIFO">FIFO</SelectItem>
                      <SelectItem value="LIFO">LIFO</SelectItem>
                      <SelectItem value="AVERAGE">Gennemsnit</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Kostpris</Label>
                  <Input type="number" value={form.unitCost} onChange={(e) => setForm({ ...form, unitCost: Number(e.target.value) })} />
                </div>
                <div className="space-y-2">
                  <Label>Salgspris (ekskl.)</Label>
                  <Input type="number" value={form.salesPrice} onChange={(e) => setForm({ ...form, salesPrice: Number(e.target.value) })} />
                </div>
                <div className="space-y-2">
                  <Label>Moms %</Label>
                  <Input type="number" value={form.vatPercent} onChange={(e) => setForm({ ...form, vatPercent: Number(e.target.value) })} />
                </div>
              </div>
            ) : (
              <>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-500">Kostmetode</span>
                  <span>{item.costMethod}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-500">Kostpris</span>
                  <span>{formatCurrency(item.unitCost)}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-500">Salgspris (ekskl.)</span>
                  <span>{formatCurrency(item.salesPrice)}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-500">Salgspris (inkl.)</span>
                  <span>{formatCurrency(item.salesPriceInclVat)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Moms</span>
                  <span>{item.vatPercent}%</span>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Typer</CardTitle>
          </CardHeader>
          <CardContent>
            {editing ? (
              <div className="flex gap-6">
                <div className="flex items-center gap-2">
                  <Checkbox checked={form.isPurchased} onCheckedChange={(v) => setForm({ ...form, isPurchased: !!v })} />
                  <Label>Købsvare</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox checked={form.isSold} onCheckedChange={(v) => setForm({ ...form, isSold: !!v })} />
                  <Label>Salgsvare</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox checked={form.isInventory} onCheckedChange={(v) => setForm({ ...form, isInventory: !!v })} />
                  <Label>Lagerføres</Label>
                </div>
              </div>
            ) : (
              <div className="flex gap-4">
                {item.isPurchased && <span className="rounded bg-blue-50 px-2 py-1 text-sm text-blue-700">Købsvare</span>}
                {item.isSold && <span className="rounded bg-green-50 px-2 py-1 text-sm text-green-700">Salgsvare</span>}
                {item.isInventory && <span className="rounded bg-purple-50 px-2 py-1 text-sm text-purple-700">Lagerføres</span>}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
