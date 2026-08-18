import type { Metadata, Viewport } from "next";
import { AppProvider } from "@/lib/store";
import { ThemeProvider } from "@/lib/theme";
import { AppShell } from "@/components/AppShell";
import "./globals.css";

export const metadata: Metadata = {
  title: "DSA Mastery — Learn Python & Algorithms",
  description:
    "Master Python and Data Structures & Algorithms through interactive lessons, visualizations, AI guidance, coding practice and personalized interview preparation.",
  keywords: ["Python", "DSA", "algorithms", "data structures", "interview prep", "coding"],
  openGraph: {
    title: "DSA Mastery",
    description: "Learn Python and DSA through interactive lessons, visualizations and AI guidance.",
    type: "website"
  }
};

export const viewport: Viewport = {
  themeColor: "#07080C",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <AppProvider>
            <AppShell>{children}</AppShell>
          </AppProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
