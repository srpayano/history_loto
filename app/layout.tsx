import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "History Loto - Resultados de Loterías Dominicanas en Tiempo Real",
  description: "Plataforma completa de resultados de loterías dominicanas con histórico completo. Lotería Nacional, Leidsa, Loteka, La Primera, Real y más.",
  keywords: ["lotería", "dominicana", "resultados", "histórico", "sorteos", "Leidsa", "Loteka", "La Primera", "Real"],
  authors: [{ name: "History Loto" }],
  openGraph: {
    type: "website",
    locale: "es_DO",
    url: "https://historyloto.com",
    title: "History Loto - Resultados de Loterías Dominicanas",
    description: "Consulta resultados en vivo y histórico completo de todas las loterías dominicanas",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full">
      <body className={`${inter.className} min-h-full flex flex-col bg-gray-50 text-gray-900`}>
        <Providers>
          <Header />
          <main className="flex-1 container mx-auto px-4 py-8">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}