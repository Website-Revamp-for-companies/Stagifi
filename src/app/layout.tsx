import type { Metadata } from "next";
import Script from "next/script";
import { Inter } from "next/font/google";
import "./globals.css";
import "./theme-dark.css";
import "./theme-dark-manual.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWidgets from "@/components/FloatingWidgets";
import { RevealObserver } from "@/components/Motion";
import { IntroLoader, introInitScript } from "@/components/Intro";
import { SITE } from "@/lib/site";
import { themeInitScript } from "@/components/ThemeToggle";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Stagifi | Intelligence Behind Real Estate", template: "%s" },
  description:
    "Stagifi develops AI-powered PropTech products, real estate platforms, virtual staging and immersive digital solutions.",
  icons: { icon: "/images/brand/download-1-1.png", apple: "/images/brand/download-1-1.png" },
};

/** Inter is the site typeface (the .v2-* and page templates name it); without this it was never loaded. */
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={inter.variable} suppressHydrationWarning>
      <head>
        {/* Sets data-theme before first paint, so there is no flash of the wrong theme. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {/* Shows the branded intro once per visit rather than on every full page load. */}
        <script dangerouslySetInnerHTML={{ __html: introInitScript }} />
      </head>
      <body>
        <IntroLoader />
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingWidgets />
        <RevealObserver />

        {/* Third-party scripts carried over from the WordPress site */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}`} strategy="afterInteractive" />
        <Script id="ga" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${SITE.gaId}');`}
        </Script>
        <Script id="clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${SITE.clarityId}");`}
        </Script>
        <Script id="tawk" strategy="lazyOnload">
          {`var Tawk_API=Tawk_API||{},Tawk_LoadStart=new Date();(function(){var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];s1.async=true;s1.src='${SITE.tawk}';s1.charset='UTF-8';s1.setAttribute('crossorigin','*');s0.parentNode.insertBefore(s1,s0);})();`}
        </Script>
      </body>
    </html>
  );
}
