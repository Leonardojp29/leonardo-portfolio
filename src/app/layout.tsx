import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Leonardo Jurado - Desarrollador Backend",
  description: "Portfolio profesional de Leonardo Jurado, desarrollador backend especializado en PHP/Laravel, AWS e infraestructura cloud.",
  keywords: "desarrollador backend, PHP, Laravel, AWS, PostgreSQL, MySQL, Lima Perú",
  authors: [{ name: "Leonardo Jurado" }],
  creator: "Leonardo Jurado",
  publisher: "Leonardo Jurado",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://tu-dominio.vercel.app",
    title: "Leonardo Jurado - Desarrollador Backend",
    description: "Portfolio profesional de desarrollador backend especializado en PHP/Laravel y AWS",
    siteName: "Leonardo Jurado Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Leonardo Jurado - Desarrollador Backend",
    description: "Portfolio profesional de desarrollador backend especializado en PHP/Laravel y AWS",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
