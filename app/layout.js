import { Barlow_Condensed, Barlow } from "next/font/google";
import "./globals.css";

const display = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--f-display" });
const body = Barlow({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-body" });

export const metadata = {
  title: "Anmol Thakur | Freelance AI & Full-Stack Engineer",
  description: "I build AI assistants that answer from your documents and ship them as web or mobile apps. See my work in applied AI, mobile development, and deployment automation.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
