import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/lib/auth-context';

export const metadata: Metadata = {
  title: 'ModernERP',
  description: 'Enterprise ERP system',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="da">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
