import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Saraswati Video Generator",
  description: "Generate a 16:9 animated Saraswati video (WebM)",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
