import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "DigitalFlow - Digital Agency",
  description:
    "Transform your business with cutting-edge digital solutions. Web design, development, and marketing services.",
  keywords: "digital agency, web design, development, marketing",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
