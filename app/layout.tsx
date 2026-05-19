import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "History Loto | Resultados Dominicanos en Tiempo Real",
  description: "Plataforma líder de resultados de loterías dominicanas. Consulta resultados en vivo, histórico completo, estadísticas y predicciones.",
  keywords: ["lotería dominicana", "resultados", "Leidsa", "Loteka", "Lotería Nacional", "La Primera", "Real", "Americana", "sorteos", "números ganadores"],
  authors: [{ name: "History Loto" }],
  openGraph: {
    type: "website",
    locale: "es_DO",
    url: "https://historyloto.com",
    title: "History Loto | Resultados Dominicanos en Tiempo Real",
    description: "Consulta resultados en vivo y histórico completo de todas las loterías dominicanas",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "History Loto | Resultados Dominicanos en Tiempo Real",
    description: "Plataforma líder de resultados de loterías dominicanas",
    images: ["/twitter-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#4f46e5" />
      </head>
      <body className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 font-sans text-gray-900 antialiased">
        <Providers>
          <div className="relative flex min-h-screen flex-col">
            {/* Background pattern */}
            <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem] opacity-20" />
            
            {/* Animated gradient blob */}
            <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-gradient-to-r from-blue-200 to-purple-200 opacity-30 blur-3xl" />
            <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-gradient-to-r from-green-200 to-teal-200 opacity-30 blur-3xl" />
            
            <Header />
            <main className="flex-1">
              <div className="container mx-auto px-4 py-8">
                {children}
              </div>
            </main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}