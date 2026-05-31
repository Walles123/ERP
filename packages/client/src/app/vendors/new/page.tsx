'use client';

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';

export default function NewVendorPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: '',
    addressLine1: '',
    addressLine2: '',
    postalCode: '',
    city: '',
    countryCode: 'DK',
    phone: '',
    email: '',
    cvr: '',
    paymentTermsCode: '30D',
    currencyCode: 'DKK',
  });

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/vendors', {
        name: form.name,
        address: {
          addressLine1: form.addressLine1,
          addressLine2: form.addressLine2 || undefined,
          postalCode: form.postalCode,
          city: form.city,
          countryCode: form.countryCode,
        },
        phone: form.phone || undefined,
        email: form.email || undefined,
        cvr: form.cvr || undefined,
        paymentTermsCode: form.paymentTermsCode,
        currencyCode: form.currencyCode,
      });
      router.push('/vendors');
    } catch (err) {
      console.error('Failed to create vendor', err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Ny leverandør</h1>
      </div>

      <form onSubmit={handleSubmit}>
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Generel information</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="name">Navn *</Label>
              <Input id="name" value={form.name} onChange={(e) => handleChange('name', e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cvr">CVR</Label>
              <Input id="cvr" value={form.cvr} onChange={(e) => handleChange('cvr', e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={form.email} onChange={(e) => handleChange('email', e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Telefon</Label>
              <Input id="phone" value={form.phone} onChange={(e) => handleChange('phone', e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="paymentTerms">Betalingsbetingelser</Label>
              <Input id="paymentTerms" value={form.paymentTermsCode} onChange={(e) => handleChange('paymentTermsCode', e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Adresse</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="addressLine1">Adresse *</Label>
              <Input id="addressLine1" value={form.addressLine1} onChange={(e) => handleChange('addressLine1', e.target.value)} required />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="addressLine2">Adresse 2</Label>
              <Input id="addressLine2" value={form.addressLine2} onChange={(e) => handleChange('addressLine2', e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="postalCode">Postnummer *</Label>
              <Input id="postalCode" value={form.postalCode} onChange={(e) => handleChange('postalCode', e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="city">By *</Label>
              <Input id="city" value={form.city} onChange={(e) => handleChange('city', e.target.value)} required />
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-3">
          <Button type="submit" disabled={saving}>
            {saving ? 'Gemmer...' : 'Gem leverandør'}
          </Button>
          <Button type="button" variant="outline" onClick={() => router.push('/vendors')}>
            Annuller
          </Button>
        </div>
      </form>
    </AppLayout>
  );
}
