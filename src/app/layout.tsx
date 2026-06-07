import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SINTAX — Streetwear & High Fashion',
  description: 'Коллекция, собранная вручную из архивов Tokyo, London, LA. Каждая вещь — отдельная грамматика.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
