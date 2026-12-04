import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { Header } from "@/components/Header";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s · Pipa Clara",
    default: "Pipa Clara",
  },
  description:
    "Ya no pongas dinero de tu bolsa: la pipa se pide cuando ya juntaron todos, y los litros se miden frente al pipero.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">{children}</main>
        <footer className="space-y-3 border-t border-line px-4 py-6 text-center text-sm text-muted">
          <p>Pipa Clara no vende pipas ni califica piperos. Solo mide cantidad, no calidad del agua.</p>
          <p className="flex flex-wrap justify-center gap-x-6">
            <Link href="/privacidad" className="inline-block py-2 font-semibold text-teal underline">
              Privacidad
            </Link>
            <Link href="/actividad" className="inline-block py-2 font-semibold text-teal underline">
              Actividad
            </Link>
            <a
              href="https://github.com/fatimafortes/pipa-clara-venture/tree/main/docs"
              className="inline-block py-2 font-semibold text-teal underline"
            >
              Docs y bitácora
            </a>
          </p>
        </footer>
      </body>
    </html>
  );
}
