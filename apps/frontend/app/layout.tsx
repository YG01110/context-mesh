import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { NavigationProgress } from "@/components/navigation-progress";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const siteUrl = (
  process.env.NEXT_PUBLIC_APP_URL ||
  process.env.FRONTEND_URL ||
  "https://ContextMesh.cloud"
).replace(/\/$/, "");

const title = "ContextMesh · Project Continuity Layer for AI Coding";
const description =
  "ContextMesh remembers the context around your codebase — decisions, failed attempts, unfinished tasks, conventions — and hands any coding agent a verified resume packet with receipts.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s · ContextMesh",
  },
  description,
  applicationName: "ContextMesh",
  keywords: [
    "project continuity layer",
    "agent memory",
    "coding agent",
    "memory with receipts",
    "resume packet",
    "context engine",
    "AI agents",
  ],
  authors: [{ name: "Yash Gupta", url: "https://yashgupta.dev" }],
  creator: "Yash Gupta",
  publisher: "ContextMesh",
  icons: {
    icon: [{ url: "/icon", type: "image/png" }],
    apple: [{ url: "/apple-icon", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "ContextMesh",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "ContextMesh",
  applicationCategory: "DeveloperApplication",
  description,
  url: siteUrl,
  logo: `${siteUrl}/icon`,
  image: `${siteUrl}/opengraph-image`,
  author: {
    "@type": "Person",
    name: "Yash Gupta",
    url: "https://yashgupta.dev",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased bg-background text-foreground"
    >
      <body className="min-h-full flex flex-col bg-background font-sans text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NavigationProgress />
        <SiteHeader />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
