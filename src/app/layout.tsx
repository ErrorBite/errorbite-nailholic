import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nailholic Studio — Bespoke Nail Art & Extensions | Koregaon Park, Pune",
  description:
    "Editorial nail artistry, glazed chrome, bridal extensions, velvet cat-eye, and serene hand & foot rituals in Koregaon Park, Pune. Open daily 10 AM – 10 PM.",
  openGraph: {
    title: "Nailholic Studio — Koregaon Park, Pune",
    description:
      "Bespoke nail art, builder gel, chrome finishes, and luxury mani-pedi rituals on North Main Road, Koregaon Park.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="font-sans bg-ivory text-espresso antialiased">
        {children}
      </body>
    </html>
  );
}
