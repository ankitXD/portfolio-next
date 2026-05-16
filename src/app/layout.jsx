import { Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-brand",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Ankit Gupta | Full Stack Developer",
    template: "%s | Ankit Gupta",
  },
  description:
    "Performance-oriented and user-centric Full Stack Developer specializing in React.js, Node.js, and modern web technologies.",
  keywords: [
    "Ankit Gupta",
    "Full Stack Developer",
    "React Developer",
    "Node.js Developer",
    "JavaScript Engineer",
    "Web Developer India",
    "MERN Stack Developer",
  ],
  authors: [{ name: "Ankit Gupta" }],
  robots: "index, follow",
  alternates: { canonical: "https://justankit.dev/" },
  icons: { icon: "/my_img.svg" },
  openGraph: {
    title: "Ankit Gupta",
    description:
      "Performance-oriented and user-centric Full Stack Developer specializing in React.js, Node.js, and modern web technologies.",
    type: "website",
    siteName: "Ankit Gupta Portfolio",
    url: "https://justankit.dev/",
    images: [
      {
        url: "https://justankit.dev/summary_large_image.png",
        width: 1920,
        height: 1080,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ankit Gupta",
    description:
      "Performance-oriented and user-centric Full Stack Developer specializing in React.js, Node.js, and modern web technologies.",
    images: ["https://justankit.dev/summary_large_image.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Ankit Gupta",
              url: "https://justankit.dev/",
              jobTitle: "Full Stack Developer",
              sameAs: [
                "https://github.com/ankitXD",
                "https://www.linkedin.com/in/ankit-gupta-s3v3nc3/",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <ThemeProvider>
          <ScrollToTop />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>

        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://unpkg.com/vanta/dist/vanta.fog.min.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
