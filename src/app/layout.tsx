import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Syne } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Script from "next/script";
import { ThemeProvider } from "@/components/ThemeProvider";
import ThreeBackground from "@/components/ThreeBackground";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://visheshportfolio-murex.vercel.app";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0e0e0e" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Vishesh Nagar | Kota Web Developer, App Developer & Web Designer",
    template: "%s | Vishesh Nagar — Kota Web Developer",
  },
  description:
    "Vishesh Nagar is a Web Developer, Mobile App Developer (Flutter & Firebase), and Web Designer in Kota, Rajasthan. Pursuing IMCA (3rd Sem) at University of Kota, working with WebCrafters & Executive Plans agency.",
  keywords: [
    "Vishesh Nagar",
    "Vishesh Nagar Kota",
    "Kota Web Developer",
    "Web Designer in Kota",
    "Web Developer Kota Rajasthan",
    "App Developer Kota",
    "Flutter Developer Kota",
    "WebCrafters",
    "Executive Plans",
    "IMCA University of Kota",
    "Aapno College App",
    "Taskify App",
    "Freelance Web Designer Kota",
  ],
  authors: [{ name: "Vishesh Nagar", url: siteUrl }],
  creator: "Vishesh Nagar",
  publisher: "Executive Plans & WebCrafters",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Vishesh Nagar Portfolio",
    title: "Vishesh Nagar | Kota Web Developer, App Developer & Web Designer",
    description:
      "Portfolio of Vishesh Nagar — Web Developer, Flutter App Developer, and Web Designer in Kota, Rajasthan. Associated with WebCrafters & Executive Plans.",
    images: [
      {
        url: "/images/photo1.jpg",
        width: 800,
        height: 800,
        alt: "Vishesh Nagar — Web Developer and Web Designer in Kota",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vishesh Nagar | Kota Web Developer & Web Designer",
    description:
      "Web Developer, Flutter App Developer & Web Designer in Kota, Rajasthan. WebCrafters & Executive Plans.",
    images: ["/images/photo1.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "p:domain_verify": "4daf9c4261d6789db397000b3e9c4b48",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "Vishesh Nagar",
        url: siteUrl,
        image: `${siteUrl}/images/photo1.jpg`,
        jobTitle: "Web Developer, App Developer & Web Designer",
        description:
          "Web Developer, Flutter App Developer, and Web Designer in Kota, Rajasthan. IMCA 3rd Semester student at University of Kota, working with WebCrafters and Executive Plans.",
        telephone: "+91-7878314215",
        email: "visheshnagar893@gmail.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Talwandi",
          addressLocality: "Kota",
          addressRegion: "Rajasthan",
          addressCountry: "IN",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "University of Kota (UOK)",
        },
        worksFor: [
          {
            "@type": "Organization",
            name: "WebCrafters",
            url: "https://webcrafters.tevoit.in/",
          },
          {
            "@type": "Organization",
            name: "Executive Plans",
          },
        ],
        sameAs: [
          "https://github.com/Vishesh-Nagar",
          "https://www.linkedin.com/in/vishesh-nagar-1320361a2",
          "https://www.instagram.com/__sonu_nagar305/",
          "https://webcrafters.tevoit.in/",
        ],
        knowsAbout: [
          "Web Development",
          "Web Design",
          "Mobile App Development",
          "Flutter",
          "Dart",
          "Firebase",
          "React",
          "Next.js",
          "Python",
          "UI/UX Design",
          "SEO",
          "Video Editing",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Vishesh Nagar — Kota Web Developer & Web Designer",
        publisher: { "@id": `${siteUrl}/#person` },
      },
    ],
  };

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${syne.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <ThreeBackground />
          <SmoothScroll>
            <div className="relative z-10">{children}</div>
          </SmoothScroll>
          <Script id="chatling-config" strategy="beforeInteractive">
            {`window.chtlConfig = { chatbotId: "5793738364" }`}
          </Script>
          <Script
            async
            data-id="5793738364"
            id="chtl-script"
            src="https://chatling.ai/js/embed.js"
            strategy="lazyOnload"
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
