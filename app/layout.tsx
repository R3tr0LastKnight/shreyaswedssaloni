import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shreyas & Saloni · 18 January 2027",
  description:
    "With the blessings of Ganesh ji, the Shahu and Jais families invite you to celebrate the wedding of Shreyas and Saloni at Mangli Lake Farm, Nagpur.",
  openGraph: {
    title: "Shreyas & Saloni · Save the Date",
    description:
      "Join us on Monday, 18 January 2027 at Mangli Lake Farm, Nagpur.",
    type: "website",
  },
  icons: {
    icon: [
      {
        media: "(prefers-color-scheme: dark)",
        url: "/icon_dark.png",
        href: "/icon_dark.png",
      },
      {
        media: "(prefers-color-scheme: light)",
        url: "/icon_light.png",
        href: "/icon_light.png",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#6e1f2f",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
