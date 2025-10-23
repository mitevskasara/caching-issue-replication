import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CodewithSara - Caching issue replication',
  description: 'Simple example explaining how caching works on different browsers developed for the purposes of codewithsara.dev blog',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <header className="w-full bg-white shadow-md p-4 flex justify-end">
          <Link href="/" className="font-semibold text-black">
            Home
          </Link>
          <Link href="/profile" className="font-semibold ml-2 text-black">
            Profile
          </Link>
        </header>
        {children}
      </body>
    </html>
  );
}
