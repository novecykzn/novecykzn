import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const lora = localFont({
  src: [
    {
      path: "../fonts/lora/Lora-VariableFont_wght.ttf",
      style: "normal",
    },
    {
      path: "../fonts/lora/Lora-Italic-VariableFont_wght.ttf",
      style: "italic",
    },
  ],
  variable: "--font-lora",
  display: "swap",
});

const avenirNext = localFont({
  src: [
    {
      path: "../fonts/avenir-next/AvenirNext-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/avenir-next/AvenirNext-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/avenir-next/AvenirNext-DemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../fonts/avenir-next/AvenirNext-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../fonts/avenir-next/AvenirNext-Italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-avenir",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Novecy KZN",
    template: "%s | Novecy KZN",
  },
  description:
    "Novecy CP KZN — quality-led pharmaceutical compounding for healthcare professionals in KwaZulu-Natal.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/brand/icon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/brand/icon.png", type: "image/png", sizes: "48x48" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lora.variable} ${avenirNext.variable}`}>
      <body className="min-h-dvh flex flex-col antialiased">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
