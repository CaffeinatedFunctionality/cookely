import './globals.css';
import type { Metadata } from 'next';
import { Layout } from '@/components/Layout';
import { AuthProvider } from '@/context/AuthContext';

export const metadata: Metadata = {
  title: 'Cookely - Privacy-First Recipe App',
  description: 'Offline-first, ad-free recipe app with meal planning and grocery lists',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Layout>{children}</Layout>
        </AuthProvider>
      </body>
    </html>
  );
}