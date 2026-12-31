import './globals.css';

import localFont from 'next/font/local'
import { Analytics } from "@vercel/analytics/next"

const suse_mono = localFont({
  src : '../fonts/SUSEMono-VariableFont_wght.ttf',
  variable : '--font-suse-mono'
});

export const metadata = {
  title: "Sameep Shah",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/ss.svg", sizes: "any", type: "image/svg+xml" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
};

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
