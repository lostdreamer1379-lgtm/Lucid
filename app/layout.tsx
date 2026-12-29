import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lucid — Think clearly. Speak deliberately.",
  description: "A personal space to sharpen your thinking, articulation and confidence through deliberate speaking practice.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
