import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";



export const metadata: Metadata = {
  title: 'Travel Point Agra | 24/7 Car Rental & Tour Packages',
  description: 'Book reliable taxi service in Agra & Delhi. We offer airport pickups, local tours, and outstation packages to Shimla, Manali, Haridwar. 24/7 contact 6396699711.',
  openGraph: {
    "title": "Travel Point Agra",
    "description": "Your expert travel partner for car rentals and tours.",
    "type": "website",
    "siteName": "Travel Point Agra"
  },
};

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
