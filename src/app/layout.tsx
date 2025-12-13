import type { Metadata } from "next";
import { Sen } from "next/font/google";
import "@/styles/globals.css";
import { Toaster } from "sonner";

const sen = Sen({
  variable: "--font-sen",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bright",
  description: "Bright Social CMS is a content management system for Bright Social",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${sen.variable} antialiased`}>
        {children}
        <Toaster position="top-right" closeButton={true} />
      </body>
    </html>
  );
}
