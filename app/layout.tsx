import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AvailabilityProvider } from "@/contexts/AvailabilityContext";
import { PatientAuthProvider } from "@/contexts/PatientAuthContext";
import { AdminAuthProvider } from "@/contexts/AdminAuthContext";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dr. Allaberdiyev Ikrom - Orthopedic Surgeon | Book Appointment",
  description:
    "Expert orthopedic care with Dr. Allaberdiyev Ikrom. Specialized in bone surgeries, joint replacements, sports injuries, and trauma care. Book your appointment today.",
  keywords: [
    "orthopedic surgeon",
    "bone surgery",
    "joint replacement",
    "sports injuries",
    "trauma care",
    "Dr. Allaberdiyev Ikrom",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <LanguageProvider>
          <AdminAuthProvider>
            <AvailabilityProvider>
              <PatientAuthProvider>
                {children}
              </PatientAuthProvider>
            </AvailabilityProvider>
          </AdminAuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
