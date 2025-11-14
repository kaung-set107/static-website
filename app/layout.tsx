
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/features/Navbar";
import { ThemeProvider } from "next-themes";

export const metadata: Metadata = {
  title: "Online Course Marketplace",
  description: "Learn anything, anytime, anywhere",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={true}
        >
          <Navbar />
          <main className="p-4">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
