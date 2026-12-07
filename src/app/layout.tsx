import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "./globals.css";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PROFILE } from "@/data/profile";

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#080B12",
  width: "device-width",
  initialScale: 1,
};

const DEFAULT_TITLE = `${PROFILE.name} | Data Engineer | Data Platform & AI`;
const DEFAULT_DESCRIPTION =
  "Portfolio of Qazi Noman Alam, a Data Engineer specializing in PySpark, Databricks, Delta Lake, Kafka, AWS, Azure, data platforms, and AI-powered engineering solutions.";

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${PROFILE.name}`,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "Qazi Noman Alam",
    "Data Engineer",
    "Data Engineering",
    "Data Platform Engineer",
    "PySpark",
    "Databricks",
    "Delta Lake",
    "Apache Spark",
    "Kafka",
    "AWS",
    "Azure",
    "Data Pipelines",
    "Data Platforms",
    "AI and Machine Learning",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.githubUrl }],
  creator: PROFILE.name,
  publisher: PROFILE.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PROFILE.siteUrl,
    siteName: `${PROFILE.name} — Portfolio`,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="flex min-h-full flex-col bg-[#080B12] text-[#F8FAFC]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionProvider>
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
