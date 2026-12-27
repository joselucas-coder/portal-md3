import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, Roboto_Mono } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer"
import "./globals.css";

const Fraunces_ = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
})

const PlusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

const RobotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portal MD3",
  description: "Portal MD3 é um portal de notícias sobre o universo de League of Legends.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${PlusJakartaSans.variable} ${Fraunces_.variable} ${RobotoMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
      <Header />
      {children}
      <Footer />
    </body>
    </html>
  );
}
