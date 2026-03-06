import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "MERONA | Modul Daya dan Tutorial Elektronika",
    template: "%s | MERONA",
  },
  description:
    "MERONA menghadirkan modul daya presisi, tutorial STM32, dan panduan elektronika praktis untuk membantu proses belajar dan pengembangan sistem embedded.",
  keywords: [
    "tutorial STM32",
    "tutorial elektronika",
    "DC-DC converter",
    "buck converter",
    "boost converter",
    "embedded systems",
    "precision power",
    "MERONA",
  ],
  metadataBase: new URL("https://example.com"),
};

const themeScript = `
(function(){
  var t = localStorage.getItem('merona-theme');
  if (!t) t = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', t);
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
