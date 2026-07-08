import "@/app/globals.css";
import { Providers } from "@/app/providers";

export const metadata = {
  title: "Babji Caterers & Hall — Caterers & Function Hall in Mazgaon, Mumbai",
  description:
    "Babji Caterers & Hall — Premium caterers and function hall in Sitafalwadi, Mazgaon, Mumbai 400010. Weddings, pre-wedding events, family celebrations, community thaals.",
  keywords:
    "caterers Mazgaon, function hall Mumbai, wedding catering Mumbai, pre-wedding hall Mazgaon, Babji Caterers, community thaal Mumbai",
  openGraph: {
    title: "Babji Caterers & Hall — Mazgaon, Mumbai",
    description:
      "Full-service catering and a warm function hall in Mazgaon, Mumbai. Food your family will remember.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* Fraunces: a warm, editorial soft-serif with real character + optical sizing.
            Hanken Grotesk: a humanist sans for calm, legible body/UI text. */}
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500;1,9..144,600&family=Hanken+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
