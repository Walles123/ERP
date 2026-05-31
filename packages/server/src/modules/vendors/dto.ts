export interface CreateVendorDto {
  name: string;
  addressLine1: string;
  addressLine2?: string;
  postalCode: string;
  city: string;
  countryCode?: string;
  phone?: string;
  email?: string;
  cvr?: string;
  vatNumber?: string;
  paymentTermsCode?: string;
  currencyCode?: string;
}

export interface UpdateVendorDto {
  name?: string;
  addressLine1?: string;
  addressLine2?: string;
  postalCode?: string;
  city?: string;
  countryCode?: string;
  phone?: string;
  email?: string;
  cvr?: string;
  vatNumber?: string;
  paymentTermsCode?: string;
  currencyCode?: string;
}
