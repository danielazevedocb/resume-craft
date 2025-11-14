import { cn } from '@/lib/utils';
import type { Metadata } from 'next';
import { Nunito } from 'next/font/google';
import '../styles/globals.css';
import { ThemeProvider } from '@/components/shared/theme-provider';

const fontSans = Nunito({ subsets: ['latin'], variable: '--font-sans' });
const fontTitle = Nunito({ subsets: ['latin'], variable: '--font-title' });

export const metadata: Metadata = {
  title: 'ResumeCraft',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={cn(
          'min-h-screen  bg-background font-sans antialiased',
          fontSans.variable,
          fontTitle.variable,
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
