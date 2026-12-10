import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Costwolds | Estate Vineyard & Specialty Table Grapes",
  description:
    "Discover Costwolds, a sunlit family-tended vineyard cultivating Autumn Royal, Cotton Candy, Crimson Seedless, Thompson Seedless, Kyoho, Red Globe grapes, and our estate grape ice cream.",
  keywords: [
    "Costwolds",
    "Costwolds Vineyard",
    "Table Grapes",
    "Autumn Royal",
    "Cotton Candy Grapes",
    "Crimson Seedless",
    "Kyoho",
    "Red Globe",
    "Thompson Seedless",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
