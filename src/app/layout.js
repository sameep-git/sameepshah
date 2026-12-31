import './globals.css';

import localFont from 'next/font/local'
import { Analytics } from "@vercel/analytics/next"

const suse_mono = localFont({
  src : '../fonts/SUSEMono-VariableFont_wght.ttf',
  variable : '--font-suse-mono'
});

export const metadata = { title: "Sameep Shah" };

export default function RootLayout({ children }) {
  return (
    <html lang="en"
      className={suse_mono.variable}
    >
      <body className={`text-text bg-background`}>
        <Analytics />
        {children}
      </body>
    </html>
  );
}
