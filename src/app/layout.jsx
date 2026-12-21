import { Great_Vibes } from "next/font/google";
import "./globals.css";

const script = Great_Vibes({ weight: "400", subsets: ["latin"], variable: "--font-script", display: "swap" });

export const metadata = {
  title: "Worldvision International Nepal - East Field Office",
  description: "Private, serverless Secret Santa draws. No accounts, no database.",
  referrer: "no-referrer",
};

export const viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={script.variable}>
      <body className="font-sans text-navy antialiased">
        <main className="mx-auto min-h-screen w-full max-w-md">{children}</main>
      </body>
    </html>
  );
}
