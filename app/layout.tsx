import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Archivo_Black } from "next/font/google";
import { Shell } from "@/components/shell/Shell";
import { StoreProvider } from "@/components/store/StoreProvider";
import { getCurrentUser } from "@/lib/auth";
import { getBalance } from "@/lib/store";
import type { PublicUser } from "@/components/auth/types";
import type { StoreBalance } from "@/lib/store";
import "./globals.css";

export const dynamic = "force-dynamic";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-archivo-black",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:6700";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Motionlinx — Digital Marketing Arsenal",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "Full digital marketing arsenal: SEO tools, marketing suite, and video editing studio. Everything you need to dominate search, social, and content.",
  url: siteUrl,
  offers: {
    "@type": "AggregateOffer",
    offerCount: 47,
    priceCurrency: "CR",
    price: "0",
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Motionlinx — Digital Marketing Arsenal",
    template: "%s · Motionlinx",
  },
  description:
    "Full digital marketing arsenal: SEO tools, marketing suite, and video editing studio. Everything you need to dominate search, social, and content.",
  keywords: [
    "SEO tools",
    "digital marketing",
    "video editing",
    "marketing suite",
    "SEO toolkit",
    "content marketing",
    "rank tracking",
    "keyword research",
  ],
  authors: [{ name: "Motionlinx" }],
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Motionlinx — Digital Marketing Arsenal",
    description:
      "SEO tools, marketing campaigns, and video editing — one integrated arsenal. Deployed for scale.",
    siteName: "Motionlinx",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Motionlinx — Digital Marketing Arsenal",
    description:
      "SEO tools, marketing campaigns, and video editing — one integrated arsenal.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0c",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  const publicUser: PublicUser | null = user
    ? { id: user.id, uid: user.uid, email: user.email, name: user.name }
    : null;

  let initialBalance: StoreBalance | null = null;
  if (user) {
    try {
      initialBalance = getBalance(user.id);
    } catch {
      // balance fetch failed silently
    }
  }

  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${archivoBlack.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans text-ink-primary antialiased">
        <StoreProvider initialBalance={initialBalance}>
          <Shell user={publicUser}>{children}</Shell>
        </StoreProvider>
      </body>
    </html>
  );
}
