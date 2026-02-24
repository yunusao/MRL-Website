import "./globals.css";
import { Barlow_Condensed } from "next/font/google";

const mrl = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-mrl",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${mrl.variable} font-[var(--font-mrl)] font-black antialiased`}>
        {children}
      </body>
    </html>
  );
}