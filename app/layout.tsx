import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Geist, IBM_Plex_Mono, Inter } from "next/font/google";
import { site } from "@/lib/site";
import { themeColors, themeScript } from "@/lib/theme";
import Footer from "./components/Footer";
import Header from "./components/Header";
import JsonLd from "./components/JsonLd";
import WhatsAppButton from "./components/WhatsAppButton";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: "400",
  preload: false,
});

const title = "Centres of Excellence & Smart Labs in India | Technoledge";
const description =
  "Technoledge sets up campus labs, trains faculty and connects students with industry projects across India. Explore our centres, courses and hiring services.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Technoledge" },
  description,
  creator: site.legalName,
  publisher: site.legalName,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    title,
    description,
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@technoledgeIND",
  },
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: themeColors.light },
    { media: "(prefers-color-scheme: dark)", color: themeColors.dark },
  ],
};

const organisation = {
  "@type": "Organization",
  "@id": `${site.url}/#organisation`,
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  logo: `${site.url}/brand/technoledge-icon-512.png`,
  description,
  foundingDate: "2010",
  email: site.email,
  telephone: site.phone.href.replace("tel:", ""),
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Incubation Cell, Plot No. 4, Surajpur-Kasna Road, Institutional Area, Knowledge Park I",
    addressLocality: "Greater Noida",
    addressRegion: "Uttar Pradesh",
    postalCode: "201310",
    addressCountry: "IN",
  },
  sameAs: site.social.map(({ href }) => href),
};

const website = {
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: site.url,
  inLanguage: "en-IN",
  publisher: { "@id": `${site.url}/#organisation` },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      className={`${geist.variable} ${inter.variable} ${plexMono.variable}`}
      // The script below may add data-theme before React starts.
      suppressHydrationWarning
    >
      <body>
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: our own static script
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <aside aria-label="WhatsApp">
          <WhatsAppButton />
        </aside>
        <Analytics />
        <JsonLd data={{ "@graph": [organisation, website] }} />
      </body>
    </html>
  );
}
